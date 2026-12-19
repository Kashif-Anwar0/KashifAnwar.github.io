(() => {
  const panel = document.querySelector('[data-lab]');
  if (!panel) return;
  const mode = panel.dataset.lab;
  const playback = mode === 'rosbag';
  const graph = mode === 'launch';
  const buttons = '<div class="demo-controls"><button>Play</button><button>Reset</button><select aria-label="Playback speed"><option value="1">1× speed</option><option value="0.5">0.5× speed</option></select></div>';
  panel.insertAdjacentHTML('beforeend',
    '<svg viewBox="0 0 450 220" role="img"></svg>' +
    (graph ? '<div class="demo-controls"><button>Listen on /rear_m</button></div>' :
    '<label>Threshold · <span></span><input type="range" min="10" max="150" step="5" value="50"></label>' + (playback ? buttons : '')) +
    '<output aria-live="polite"></output>');
  const svg = panel.querySelector('svg');
  const status = panel.querySelector('output');
  const [button, reset] = panel.querySelectorAll('button');
  const teal = '#08766e', amber = '#b94e20';
  const label = (x,y,t) => '<text x="'+x+'" y="'+y+'" text-anchor="middle">'+t+'</text>';
  if (graph) {
    let connected = true;
    function draw() {
      const box = (x,y,t) => '<rect x="'+(x-87)+'" y="'+y+'" width="174" height="42" rx="8" fill="white" stroke="#88abb4"/>'+label(x,y+26,t);
      svg.innerHTML = box(225,4,'range_sensor') + box(225,172,'clearance_monitor') +
        '<path stroke="'+teal+'" stroke-width="3" fill="none" d="M225 46V65H114V87m-6 -6l6 6 6 -6"/>' +
        box(114,89,'/distance_m') + box(336,89,'/rear_m') +
        '<path stroke="'+(connected?teal:amber)+'" stroke-width="3" fill="none" d="M'+(connected?114:336)+' 131V150H225V170m-6 -6l6 6 6 -6"/>';
      button.textContent = connected ? 'Listen on /rear_m' : 'Listen on /distance_m';
      status.textContent = connected ? 'Connected · /distance_m has 1 publisher and 1 subscriber.' : 'Waiting · /rear_m has no publisher.';
      svg.setAttribute('aria-label',status.textContent);
    }
    button.onclick = () => { connected = !connected; draw(); };
    draw();
  } else {
    const slider = panel.querySelector('input');
    const speed = panel.querySelector('select');
    const samples = [80,110,130,100,75,50,35,25,65,95];
    let count = playback ? 0 : samples.length;
    let timer = null;
    function draw() {
      const limit = Number(slider.value);
      const at = n => 182 - n;
      const points = samples.slice(0,count);
      const near = points.filter(n => n < limit).length;
      panel.querySelector('span').textContent = (limit/100).toFixed(2)+' m';
      let plot = '';
      for (let n=0;n<=150;n+=50) {
        plot += label(24,at(n)+5,(n/100).toFixed(1))+'<path stroke="#c6d6de" d="M48 '+at(n)+'H448"/>';
      }
      plot += '<path stroke="'+amber+'" stroke-width="2" stroke-dasharray="5 4" d="M48 '+at(limit)+'H448"/>';
      samples.forEach((n,i) => {
        const x = 66+i*40;
        plot += label(x,207,i+1);
        if (i<count) plot += '<rect x="'+(x-11)+'" y="'+at(n)+'" width="22" height="'+n+'" rx="3" fill="'+(n<limit?amber:teal)+'"/>'+label(x,at(n)-7,(n/100).toFixed(2));
      });
      svg.innerHTML = plot;
      status.textContent = (playback ? count+'/10 replayed · ' : '')+near+' NEAR · '+(count-near)+' CLEAR · dashed line = threshold';
      svg.setAttribute('aria-label', 'Readings in metres by sample number: '+points.map(n=>n/100).join(', ')+'. '+status.textContent);
    }
    slider.oninput = draw;
    if (playback) {
      function pause() {
        clearInterval(timer);
        timer = null;
        button.textContent = count === samples.length ? 'Replay' : 'Play';
      }
      function play() {
        if (count === samples.length) count = 0;
        draw();
        button.textContent = 'Pause';
        timer = setInterval(() => {
          count++;
          draw();
          if (count === samples.length) pause();
        }, 500/Number(speed.value));
      }
      button.onclick = () => timer === null ? play() : pause();
      reset.onclick = () => { count = 0; pause(); draw(); };
      speed.onchange = () => { if (timer !== null) { pause(); play(); } };
      window.addEventListener('pagehide',pause);
    }
    draw();
  }
  panel.hidden = false;
})();
