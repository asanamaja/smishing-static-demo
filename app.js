(() => {
  const list = document.getElementById('sampleList');
  const result = document.getElementById('result');
  const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const badgeClass = label => label === '스미싱' ? 'bad' : label === '정상' ? 'good' : 'warn';

  function render(sample) {
    document.querySelectorAll('.sample-button').forEach(button => button.classList.toggle('selected', button.dataset.id === sample.id));
    const verdictClass = sample.riskClass === 'danger' ? 'verdict-danger' : sample.riskClass === 'safe' ? 'verdict-safe' : 'verdict-review';
    result.innerHTML = `
      <div class="result-header">
        <div><small>최종 판별</small><strong class="${verdictClass}">${escapeHTML(sample.verdict)}</strong></div>
        <div><small>위험도</small><strong class="risk ${verdictClass}">${escapeHTML(sample.risk)}</strong></div>
        <div class="fusion">${escapeHTML(sample.fusion)}<span class="model-line">LLM ${escapeHTML(sample.llm)} · ML ${escapeHTML(sample.ml)} · 미리 저장된 샘플 결과</span></div>
      </div>
      <div class="message-label">분석한 예시 문자 · ${escapeHTML(sample.type)}</div>
      <div class="message-box">${escapeHTML(sample.message)}</div>
      <div class="grid">
        <section class="box"><h3>① 머신러닝 <small>Linear SVM</small></h3><div class="score-row"><span class="pill ${badgeClass(sample.ml)}">${escapeHTML(sample.ml)}</span><div class="bar"><i style="width:${Math.max(0,Math.min(100,sample.score*100))}%"></i></div><span class="score">${sample.score.toFixed(2)}</span></div><p class="note">모델 점수는 보정된 값이며 실제 위험 확률이 아닙니다.</p></section>
        <section class="box"><h3>② 의심 문구 <small>규칙으로 찾은 표현</small></h3>${sample.signals.length ? sample.signals.map(signal => `<span class="signal">${escapeHTML(signal)}</span>`).join('') : '<span class="muted">규칙으로 찾은 의심 표현이 없습니다.</span>'}</section>
        <section class="box wide"><h3>③ LLM 분석 <small>기존 시연에서 저장한 설명</small></h3><ul class="reasons">${sample.reasons.map(reason => `<li>${escapeHTML(reason)}</li>`).join('')}</ul></section>
        <section class="box wide"><h3>④ 검색된 유사 사례 <small>RAG · 샘플에 저장된 결과</small></h3>${sample.cases.map(item => `<div class="case"><span class="pill ${badgeClass(item.label)}">${escapeHTML(item.label)}</span><span class="similarity">유사도 ${escapeHTML(item.sim)}</span><p><b>${escapeHTML(item.type)}</b> · ${escapeHTML(item.text)}</p></div>`).join('')}</section>
        <section class="box wide"><h3>⑤ 관련 가이드 <small>안내 내용과 출처</small></h3>${sample.guides.map(guide => `<div class="case"><span class="similarity">${escapeHTML(guide.date)}</span><b>${escapeHTML(guide.title)}</b><p>${escapeHTML(guide.text)}</p><p><a href="${escapeHTML(guide.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(guide.source)} ↗</a></p></div>`).join('')}</section>
        <section class="box wide"><h3>⑥ 대응 방법</h3><ul class="actions">${sample.actions.map(action => `<li>${escapeHTML(action)}</li>`).join('')}</ul></section>
        <section class="box wide"><h3>정보 출처</h3><ul class="sources">${sample.sources.map(source => `<li>${escapeHTML(source)}</li>`).join('')}</ul></section>
      </div>`;
  }

  window.DEMO_SAMPLES.forEach((sample, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sample-button';
    button.dataset.id = sample.id;
    button.setAttribute('aria-label', `${index + 1}. ${sample.title}`);
    button.innerHTML = `<span class="sample-title">${index + 1}. ${escapeHTML(sample.title)}</span><span class="sample-preview">${escapeHTML(sample.message)}</span>`;
    button.addEventListener('click', () => render(sample));
    list.appendChild(button);
  });
})();
