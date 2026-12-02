(() => {
  'use strict';
  const footer = document.querySelector('.site-footer');
  if (footer && !document.querySelector('[data-research-status]')) {
    const link = document.createElement('a');
    link.href = 'automation/';
    link.textContent = '采集与发布状态';
    link.dataset.researchStatus = 'true';
    footer.appendChild(link);
  }
  const host = document.querySelector('#aboutView');
  if (!host || document.querySelector('#researchRuntime')) return;
  const section = document.createElement('section');
  section.id = 'researchRuntime';
  const heading = document.createElement('h2');
  heading.textContent = '采集与发布状态';
  const text = document.createElement('p');
  text.textContent = '正在读取最近一次云端检查记录。';
  section.append(heading, text);
  host.appendChild(section);
  fetch('automation/status.json', {cache: 'no-store'})
    .then(r => { if (!r.ok) throw new Error(); return r.json(); })
    .then(data => {
      const names = {aihot:'AI HOT', semiconductor:'半导体', robotics:'机器人与具身智能'};
      const lines = Object.entries(names).map(([key, name]) => {
        const value = data.modules?.[key] || {};
        const states = value.sourceStatuses || {};
        const normal = (states.complete || 0) + (states.healthy || 0);
        const stamp = value.updatedAt ? new Date(value.updatedAt).toLocaleString('zh-CN', {timeZone:'Asia/Shanghai',hour12:false}) : '暂无';
        return `${name}：最近检查 ${stamp}；${value.stale ? '快照过期' : value.coverageIncomplete ? '覆盖不完整' : '快照有效'}；登记 ${value.registeredSources || 0}，正常 ${normal}，部分可用 ${states.partial || 0}，待适配 ${states.unsupported || 0}。`;
      });
      text.textContent = lines.join(' ');
      const link = document.createElement('a');
      link.href = 'automation/';
      link.textContent = '查看详细运行状态';
      section.appendChild(link);
    })
    .catch(() => { text.textContent = '暂时无法读取云端状态；请查看详细运行状态页。'; });
})();
