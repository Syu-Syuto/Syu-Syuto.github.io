import { articleUrl, materialUrl, roadmap, startPrompt, buildMarkdown } from '../lib/ai-learning-roadmap';

const root = document.querySelector<HTMLElement>('#roadmap-root');
if (root) {
  const key = 'monooki.ai-learning-roadmap.v1';
  const tasks = [...root.querySelectorAll<HTMLInputElement>('input[data-task-id]')];
  const taskIds = new Set(tasks.map(t => t.dataset.taskId!));
  const notes = root.querySelector<HTMLTextAreaElement>('#roadmap-notes')!;
  const feedback = root.querySelector<HTMLElement>('#roadmap-feedback')!;
  const storageNote = root.querySelector<HTMLElement>('#roadmap-storage-note')!;
  const progress = root.querySelector<HTMLProgressElement>('#roadmap-progress-bar')!;
  const progressText = root.querySelector<HTMLElement>('#roadmap-progress-text')!;
  const fileInput = root.querySelector<HTMLInputElement>('#roadmap-import')!;
  type RecordData = { version: 1; material: string; updated: string; completed: string[]; notes: string };
  const message = (text: string) => { feedback.textContent = text; };
  const snapshot = (): RecordData => ({ version: 1, material: 'ai-learning-roadmap', updated: new Date().toISOString(), completed: tasks.filter(t=>t.checked).map(t=>t.dataset.taskId!), notes: notes.value });
  function validate(input: unknown): RecordData {
    if (!input || typeof input !== 'object') throw new Error('記録の形式が正しくありません。');
    const value = input as Partial<RecordData>;
    if (value.version !== 1 || value.material !== 'ai-learning-roadmap' || !Array.isArray(value.completed) || typeof value.notes !== 'string' || value.notes.length > 6000 || value.completed.length > taskIds.size || !value.completed.every(id=>typeof id === 'string' && taskIds.has(id)) || new Set(value.completed).size !== value.completed.length) {
      throw new Error('この教材の記録として読み込めません。形式・課題ID・メモの長さを確認してください。');
    }
    return { version: 1, material: 'ai-learning-roadmap', updated: typeof value.updated === 'string' ? value.updated : '', completed: [...value.completed], notes: value.notes };
  }
  function update() {
    const done = tasks.filter(t=>t.checked).length;
    const boundary = root.querySelector('#chapter-6')!;
    const first = tasks.filter(t => !!(t.compareDocumentPosition(boundary) & Node.DOCUMENT_POSITION_FOLLOWING));
    [first, tasks.slice(first.length)].forEach((group,i)=>{
      const count = group.filter(t=>t.checked).length;
      const bar = root.querySelector<HTMLProgressElement>('#part-bar-'+i)!;
      bar.max = group.length;
      bar.value = count;
      root.querySelector('#part-label-'+i)!.textContent = (i ? '後半' : '前半')+'　'+count+' / '+group.length+'課題（'+Math.round(count/group.length*100)+'%）';
    });
    progress.max = tasks.length;
    progress.value = done;
    progressText.textContent = `${done} / ${tasks.length}課題をチェック（${Math.round(done/tasks.length*100)}%）`;
  }
  function apply(data: RecordData) {
    const selected = new Set(data.completed);
    for (const task of tasks) task.checked = selected.has(task.dataset.taskId!);
    notes.value = data.notes;
    update();
  }
  function save() {
    update();
    try { localStorage.setItem(key, JSON.stringify(snapshot())); }
    catch { storageNote.textContent = 'この環境ではブラウザに保存できません。ページを閉じる前に「記録を保存する」でJSONファイルを保存してください。'; }
  }
  try {
    const previous = localStorage.getItem(key);
    if (previous) apply(validate(JSON.parse(previous)));
  } catch { message('以前の記録を読み込めませんでした。元データは上書きしていません。保存済みの記録があれば読み込んでください。'); }
  update();
  for (const control of root.querySelectorAll<HTMLButtonElement | HTMLInputElement | HTMLTextAreaElement>('button[disabled], input[data-task-id], #roadmap-notes')) control.disabled = false;
  for (const task of tasks) task.addEventListener('change', save);
  notes.addEventListener('input', save);

  async function copy(text: string, success: string) {
    const fallback = root!.querySelector<HTMLElement>('#roadmap-copy-fallback')!;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(text);
      fallback.hidden = true;
      message(success);
    } catch {
      const field = root!.querySelector<HTMLTextAreaElement>('#roadmap-copy-text')!;
      fallback.hidden = false;
      field.value = text;
      field.focus();
      field.select();
      message('自動コピーが使えないため、選択済みテキストを表示しました。手動でコピーしてください。');
    }
  }
  root.querySelector('[data-copy-url]')!.addEventListener('click',()=>void copy(articleUrl,'公開URLをコピーしました。公開後、AIのチャットへ貼り付けてください。'));
  root.querySelector('[data-copy-material]')!.addEventListener('click',()=>void copy(buildMarkdown(),'教材全文をコピーしました。AIのチャットへ貼り付けてください。'));
  root.querySelector('[data-export-progress]')!.addEventListener('click',()=>{
    const blob = new Blob([JSON.stringify(snapshot(),null,2)],{type:'application/json;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'monooki-ai-learning-progress.json';
    anchor.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    message('記録ファイルを保存しました。ダウンロード先を確認してください。');
  });
  root.querySelector('[data-import-progress]')!.addEventListener('click',()=>fileInput.click());
  fileInput.addEventListener('change',async()=>{
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      if (file.size > 128000) throw new Error('記録ファイルが大きすぎます。128KB以下のJSONを選んでください。');
      const parsed = validate(JSON.parse(await file.text()));
      // Validate completely before replacing any current work.
      if (!window.confirm('現在のチェックとメモを、このファイルの記録で置き換えますか？')) return;
      apply(parsed);
      save();
      message('記録を読み込みました。チェックとメモを確認してください。');
    } catch (error) { message(error instanceof Error ? error.message : '記録を読み込めませんでした。現在の記録は変更していません。'); }
    finally { fileInput.value = ''; }
  });
  root.querySelector('[data-copy-handoff]')!.addEventListener('click',()=>{
    const completed = tasks.filter(t=>t.checked).map(t=>`- ${t.closest('label')!.textContent!.trim()}`);
    const next = tasks.find(t=>!t.checked);
    const nextLabel = next?.closest('label')?.textContent?.trim() ?? '本編の全課題をチェック済み。成果物と到達基準、未実施の技能を確認し、本編修了を伝える。教材とGitHubの更新を確認し、本編の任意アンケートを未案内の場合だけ案内する。その後、＋α編は任意と明示し、続けたいか尋ねる。チェックだけで修了とは断定しない。';
    const text = `${startPrompt}\n\n【学習の引き継ぎ】\n教材版：${roadmap.updated}\n教材：${articleUrl}\n本文：${materialUrl}\n以下は学習者の自己記録で、AIによる実行確認済みという意味ではありません。\n\nチェック済み課題（${completed.length}/${tasks.length}）：\n${completed.join('\n')||'なし'}\n\n成果物・検証・未実施の技能のメモ：\n${notes.value||'未記入。成果物と実際に試した内容を質問してください。'}\n\n次の課題の候補（未チェック順。後半の候補は続行の同意を意味しません。前半修了時は必ず本人の希望を確認してください）：\n${nextLabel}\n\nまず利用サービス・プラン・使える道具と既習内容を確認し、成果物を見て適切な再開位置を決めてください。前のチャットの接続・資料・権限は利用できると仮定しないでください。`;
    void copy(text,'引き継ぎ文をコピーしました。メモに個人情報がないか確認してから、別のチャットへ渡してください。');
  });
  window.addEventListener('storage',event=>{
    if (event.key !== key) return;
    try { if (event.newValue) apply(validate(JSON.parse(event.newValue))); }
    catch { message('別タブの記録を読み込めませんでした。'); }
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-reflection]').forEach(form=>{
  form.querySelector('button')!.disabled=false;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const data=new FormData(form);
    const part=form.dataset.reflection;
    const link=document.createElement('a');
    link.download='振り返り-'+part+'.txt';
    link.href=URL.createObjectURL(new Blob(['【'+part+'】'+data.get('result')+'\n追加説明の希望：'+(data.get('help')||'記載なし')],{type:'text/plain;charset=utf-8'}));
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),10000);
  });
});
