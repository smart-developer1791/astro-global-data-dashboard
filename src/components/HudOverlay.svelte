<script lang="ts">
  import { onMount } from 'svelte';
  import { tweened } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';

  const threatLevel = tweened(34, { duration: 800, easing: cubicOut });
  const activeNodes = tweened(1042, { duration: 1000, easing: cubicOut });
  const dataThroughput = tweened(8.4, { duration: 500, easing: cubicOut });

  let logs = [
    { id: 1, text: "SYS_INIT: Core systems online.", type: "info" },
    { id: 2, text: "UPLINK: Establishing secure connection...", type: "warn" }
  ];

  onMount(() => {
    let logId = 3;
    const interval = setInterval(() => {
      threatLevel.set(Math.floor(Math.random() * 100));
      activeNodes.set(1000 + Math.floor(Math.random() * 500));
      dataThroughput.set(+(Math.random() * 15).toFixed(1));

      const newLogTypes = ["info", "info", "warn", "error"];
      const messages = [
        "PING target sector 7G", 
        "Unidentified payload detected", 
        "Rerouting traffic through proxy node", 
        "Handshake successful",
        "Encrypted packet intercepted"
      ];
      
      if (Math.random() > 0.4) {
        logs = [
          { 
            id: logId++, 
            text: messages[Math.floor(Math.random() * messages.length)], 
            type: newLogTypes[Math.floor(Math.random() * newLogTypes.length)] 
          }, 
          ...logs
        ].slice(0, 5);
      }
    }, 2000);

    return () => clearInterval(interval);
  });
</script>

<div class="pointer-events-none absolute inset-0 z-10 flex h-full w-full flex-col justify-between p-4 md:p-12">
  
  <!-- Header -->
  <header class="flex w-full items-start justify-between">
    <div class="flex items-center gap-2 md:gap-4">
      <div class="flex h-10 w-10 md:h-12 md:w-12 items-center justify-center border border-cyan-500/50 bg-black/40 backdrop-blur-md">
        <svg class="h-5 w-5 md:h-6 md:w-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <div>
        <h1 class="text-base md:text-xl font-bold uppercase tracking-widest text-cyan-50 drop-shadow-md">Global Grid</h1>
        <p class="text-[10px] md:text-xs tracking-widest text-cyan-500/80">LIVE TELEMETRY</p>
      </div>
    </div>
    
    <div class="flex flex-col items-end border-r-2 border-emerald-500 pr-2 md:pr-4 text-right backdrop-blur-sm">
      <p class="text-[8px] md:text-[10px] uppercase tracking-widest text-gray-400">System Status</p>
      <p class="text-sm md:text-lg font-mono text-emerald-400 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]">OPTIMAL</p>
    </div>
  </header>

  <!-- Side Panels -->
  <main class="pointer-events-none flex w-full flex-1 flex-col md:flex-row items-start md:items-center justify-between py-4 md:py-8 gap-4 overflow-hidden">
    <!-- Left Stats -->
    <div class="flex w-full md:w-64 flex-row md:flex-col gap-2 md:gap-6 justify-between md:justify-start">
      <div class="pointer-events-auto flex-1 border border-cyan-500/20 bg-gray-950/40 p-3 md:p-4 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.1)]">
        <p class="mb-1 text-[10px] md:text-xs text-cyan-500">THREAT LEVEL</p>
        <div class="font-mono text-2xl md:text-4xl text-cyan-50">
          {Math.round($threatLevel)}<span class="text-base md:text-xl text-cyan-500/50">%</span>
        </div>
        <div class="mt-2 h-1 w-full bg-gray-900">
          <div class="h-full bg-cyan-500 transition-all duration-300 shadow-[0_0_8px_rgba(6,182,212,0.8)]" style="width: {$threatLevel}%"></div>
        </div>
      </div>

      <div class="pointer-events-auto flex-1 border border-cyan-500/20 bg-gray-950/40 p-3 md:p-4 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.1)]">
        <p class="mb-1 text-[10px] md:text-xs text-cyan-500">ACTIVE NODES</p>
        <div class="font-mono text-2xl md:text-3xl text-cyan-50">
          {Math.round($activeNodes).toLocaleString()}
        </div>
      </div>
    </div>

    <!-- Right Logs -->
    <div class="flex w-full md:w-72 flex-col justify-end gap-1 md:gap-2 text-[10px] md:text-xs font-mono mt-auto md:mt-0">
      {#each logs as log (log.id)}
        <div class="pointer-events-auto border-l-2 bg-gray-950/60 p-1.5 md:p-2 backdrop-blur-sm transition-all
            {log.type === 'error' ? 'border-red-500 text-red-400 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]' : 
             log.type === 'warn' ? 'border-yellow-500 text-yellow-400' : 
             'border-cyan-500 text-cyan-400'}">
          [{log.id.toString().padStart(4, '0')}] {log.text}
        </div>
      {/each}
    </div>
  </main>

  <!-- Footer -->
  <footer class="flex w-full items-end justify-between">
    <div class="pointer-events-auto flex items-center gap-2 border border-cyan-500/20 bg-gray-950/40 px-3 py-1.5 md:px-4 md:py-2 backdrop-blur-md shadow-[0_0_10px_rgba(6,182,212,0.1)]">
      <div class="h-1.5 w-1.5 md:h-2 md:w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
      <span class="text-[10px] md:text-xs font-mono text-gray-300">UPLINK ESTABLISHED</span>
    </div>
    
    <div class="text-right pointer-events-auto border-b border-cyan-500 pb-1 backdrop-blur-sm">
      <p class="text-[8px] md:text-[10px] uppercase tracking-widest text-cyan-500/80">THROUGHPUT</p>
      <p class="font-mono text-base md:text-xl text-cyan-50 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]">
        {$dataThroughput.toFixed(1)} <span class="text-[10px] md:text-xs text-gray-500">TB/S</span>
      </p>
    </div>
  </footer>
</div>
