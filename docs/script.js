// ---------------- Problema 32 ----------------
function simulateCarbon() {
  const ctx = document.getElementById('carbonChart');
  const k = Math.log(0.5)/5730; // constante de decaimiento
  const t = Math.log(0.7745)/k; // tiempo estimado

  // Mostrar datos
  document.getElementById('carbonData').innerHTML = `
    Vida media: 5730 años<br>
    Fracción restante: 0.7745<br>
    Constante de decaimiento k: ${k.toFixed(6)}<br>
    Tiempo estimado: ${t.toFixed(0)} años<br>
    Rango: [${(t-1).toFixed(0)}, ${(t+1).toFixed(0)}] años
  `;

  // Gráfico
  const maxTime = 2000;
  const step = 50;
  let time = 0;
  const chart = new Chart(ctx, {
    type:'line',
    data:{labels:[],datasets:[{label:'Fracción de C-14',data:[],borderColor:'rgb(75,192,192)',tension:0.2,fill:false}]},
    options:{responsive:true,animation:false,
      scales:{x:{title:{display:true,text:'Tiempo (años)',color:'#fff'},min:0,max:maxTime,ticks:{color:'#fff'}},
              y:{title:{display:true,text:'Fracción restante',color:'#fff'},min:0,max:1,ticks:{color:'#fff'}}},
      plugins:{legend:{labels:{color:'#fff'}}}
    }
  });

  // Animar gráfico
  const interval = setInterval(()=>{
    if(time>maxTime){clearInterval(interval);return;}
    chart.data.labels.push(time);
    chart.data.datasets[0].data.push(Math.exp(k*time));
    chart.update();
    time+=step;
  },200);

  // Animar electrones del átomo
  const electrons = document.querySelectorAll('#carbonAtom .electron');
  let angle = 0;
  setInterval(()=>{
    angle+=0.05;
    electrons.forEach((el,i)=>{
      const radius = 30;
      const cx = 60 + radius*Math.cos(angle + i*Math.PI/2);
      const cy = 60 + radius*Math.sin(angle + i*Math.PI/2);
      el.setAttribute('cx',cx);
      el.setAttribute('cy',cy);
    });
  },30);
}

// ---------------- Problema 36 ----------------
function simulateCooling() {
  const ctx = document.getElementById('coolingChart');
  const hourHand = document.getElementById('hourHand');
  const minuteHand = document.getElementById('minuteHand');

  // Datos del problema
  const Ts = 69, T0 = 98.6, T1 = 79.5, T2 = 78.0;
  const k = -Math.log((T2-Ts)/(T1-Ts));
  const t1 = -Math.log((T1-Ts)/(T0-Ts))/k;
  const tDeath = 19.3; // 7:18 PM

  // Mostrar datos
  document.getElementById('coolingData').innerHTML = `
    Temperatura normal: ${T0}°F<br>
    Temperatura ambiente: ${Ts}°F<br>
    Primer medición: ${T1}°F<br>
    Segunda medición: ${T2}°F<br>
    Constante k: ${k.toFixed(4)}<br>
    Tiempo desde la muerte: ${t1.toFixed(2)} h<br>
    Hora estimada de muerte: 7:18 PM<br>
    Rango estimado: [7:13 PM, 7:23 PM]
  `;

  // Configurar gráfico
  const startTime = 0; // 0:00
  const endTime = tDeath; // hora estimada
  const step = 0.05; // incremento ~3 min
  let t = startTime;

  const chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: [],
      datasets: [
        { label: 'Temperatura', data: [], borderColor: 'rgb(255,99,132)', tension: 0.2, fill: false },
        { label: 'Temperatura ambiente', data: [], borderColor: 'rgb(0,255,0)', borderDash: [5,5], fill: false }
      ]
    },
    options: {
      responsive: true,
      animation: false,
      scales: {
        x: { title: { display: true, text: 'Hora del día', color: '#fff' },
             ticks: { color: '#fff', callback: val => {
                 let h = Math.floor(val);
                 let m = Math.round((val-h)*60);
                 return `${h.toString().padStart(2,'0')}:${m.toString().padStart(2,'0')}`;
             } },
             min: startTime, max: endTime },
        y: { title: { display: true, text: 'Temperatura (°F)', color: '#fff' },
             ticks: { color: '#fff' }, min: Ts-5, max: T0+5 }
      },
      plugins: { legend: { labels: { color: '#fff' } } }
    }
  });

  // Animar gráfico y reloj
  const interval = setInterval(() => {
    if(t > endTime){ clearInterval(interval); return; }

    // Temperatura del cuerpo
    const temp = Ts + (T0-Ts)*Math.exp(-k*(t+t1));

    // Actualizar gráfico
    chart.data.labels.push(t.toFixed(2));
    chart.data.datasets[0].data.push(temp);
    chart.data.datasets[1].data.push(Ts);
    chart.update();

    // Animar reloj
    const hourAngle = (t % 12) * 30;
    const minuteAngle = ((t*60) % 60) * 6;
    hourHand.setAttribute('transform', `rotate(${hourAngle} 60 60)`);
    minuteHand.setAttribute('transform', `rotate(${minuteAngle} 60 60)`);

    t += step;
  },50);
}
