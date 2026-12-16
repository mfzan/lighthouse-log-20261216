// Six coastal scenes, each painted twice: the keeper's 06:10 log and the 18:40 log.
// `on(id)` is false for the morning panel and true for the evening panel; every
// difference is a clue the keeper wrote down, and finding it fills the journal.
import * as P from './paint.js';

const D = (id, x, y, r, label, clue) => ({ id, x, y, r, label, clue });

export const SCENES = [
  {
    id: 'rock', name: '1 · Lighthouse Rock', times: ['06:10 — first light', '18:40 — lamp lit'],
    intro: 'Keeper Maren swears the rock rearranges itself between watches. Prove her right.',
    diffs: [
      D('beam', 300, 92, 46, 'The lamp beam', '“Lamp lit before the gulls settled. Beam sweeping east.”'),
      D('flag', 118, 66, 34, 'The tower flag', '“Changed the storm flag for the harbour colours.”'),
      D('gulls', 356, 150, 40, 'A third gull', '“Three gulls on the east wind now, not two.”'),
      D('sailstripe', 92, 300, 38, 'The sail stripe', '“The little sloop came home with a red stripe.”'),
      D('window', 150, 300, 30, 'The cottage window', '“Lit the cottage window for the ferry.”'),
      D('buoy', 392, 392, 34, 'The channel buoy', '“Buoy repainted green by the harbour crew.”'),
      D('crates', 250, 404, 38, 'A second crate', '“Oil crate landed. Two by the path now.”'),
      D('cat', 252, 272, 32, 'Maren’s cat', '“Biscuit the cat took the warm cottage roof.”'),
    ],
    paint(g, on, t) {
      P.sky(g, on('beam') ? '#2c3a5e' : '#7fb2d9', on('beam') ? '#7a5a7e' : '#cfe6f2', on('beam') ? '#e8906a' : '#fdeecb', 312);
      if (!on('beam')) P.sun(g, 386, 74, 30);
      else { P.moon(g, 64, 58, 20); [[150, 40], [220, 66], [330, 34], [410, 96]].forEach(([x, y]) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 2, 0, 7); g.fill(); }); }
      P.cloud(g, 96, 84, 0.9, on('beam') ? 'rgba(90,80,110,.85)' : 'rgba(255,255,255,.92)');
      P.cloud(g, 330, 128, 0.7, on('beam') ? 'rgba(90,80,110,.8)' : 'rgba(255,255,255,.85)');
      P.gull(g, 330, 150); P.gull(g, 372, 168, 0.8);
      if (on('gulls')) P.gull(g, 356, 132, 1.15, '#22303f');
      P.sea(g, 312, on('beam') ? '#173a52' : '#1d5a78', on('beam') ? '#2c5a78' : '#4d97b8', t);
      P.rock(g, 205, 430, 330, 130, '#66707c', '#4a525e');
      P.rock(g, 96, 438, 150, 74, '#59636f', '#414a55');
      P.foam(g, 205, 432, 300, 0.55);
      P.lighthouse(g, 150, 330, 1, on('beam'));
      P.flag(g, 104, 116, 0.9, on('flag') ? '#2e7d6b' : '#c8433c', Math.sin(t * 3) * 2);
      P.house(g, 252, 352, 96, 62, '#e8dcc4', '#7a4a3a');
      P.windowLit(g, 232, 322, 22, 26, on('window'));
      P.windowLit(g, 274, 322, 22, 26, true);
      g.fillStyle = '#4a3626'; P.roundRect(g, 246, 322, 16, 30, 6); g.fill();
      P.boat(g, 78, 356, 0.72, '#8a4b32', '#f6efdd', on('sailstripe') ? '#c8433c' : null);
      P.buoy(g, 392, 398, 1, on('buoy') ? '#2e7d6b' : '#c8433c');
      P.crate(g, 226, 420, 0.95);
      if (on('crates')) P.crate(g, 268, 420, 0.95, '#96754e');
      if (on('cat')) P.cat(g, 252, 288, 1.05, '#8a5a35');
      P.pine(g, 356, 372, 0.8); P.pine(g, 392, 384, 0.6);
      P.lampPost(g, 300, 412, 0.72, on('beam'));
    },
  },
  {
    id: 'harbour', name: '2 · Salt Harbour', times: ['07:02 — market opens', '19:15 — shutters down'],
    intro: 'The harbour changes its clothes by evening. The log catches every stitch.',
    diffs: [
      D('awning', 118, 196, 42, 'The fish-stall awning', '“Stall awning swapped to harbour teal.”'),
      D('sign', 330, 208, 40, 'The inn sign', '“Inn sign turned: FISH by day, INN by night.”'),
      D('barrels', 66, 404, 36, 'A third barrel', '“Third barrel of salt rolled out.”'),
      D('mastflag', 392, 128, 34, 'The mast pennant', '“Pennant up on the tall mast.”'),
      D('lanterns', 230, 120, 46, 'The lantern string', '“Lanterns lit along the quay.”'),
      D('cat2', 176, 420, 30, 'The quay cat', '“Cat asleep on the warm stones.”'),
      D('bucket', 286, 414, 32, 'The red bucket', '“Red bucket left by the steps.”'),
      D('boat2', 392, 330, 42, 'The moored boat', '“Blue boat moored where none was.”'),
    ],
    paint(g, on, t) {
      const eve = on('lanterns');
      P.sky(g, eve ? '#35406b' : '#6fb3dd', eve ? '#8a6480' : '#cfe9f5', eve ? '#f0a56e' : '#fdf3d8', 330);
      if (!eve) P.sun(g, 66, 66, 27); else P.moon(g, 404, 58, 19);
      P.cloud(g, 250, 70, 0.85, eve ? 'rgba(100,88,120,.85)' : 'rgba(255,255,255,.92)');
      P.gull(g, 150, 96); P.gull(g, 196, 116, 0.75);
      P.sea(g, 330, eve ? '#1a405c' : '#20607f', eve ? '#31617f' : '#57a3c2', t);
      // quay
      g.fillStyle = '#8d8578'; g.fillRect(0, 356, 460, 104);
      g.fillStyle = '#7a7264'; g.fillRect(0, 356, 460, 10);
      g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = 2;
      for (let x = 20; x < 460; x += 52) { g.beginPath(); g.moveTo(x, 368); g.lineTo(x - 14, 460); g.stroke(); }
      // buildings
      P.house(g, 92, 356, 150, 150, '#e5d3ae', '#8a4b32');
      P.house(g, 238, 356, 118, 118, '#d9c6e2', '#5a4a72');
      P.house(g, 356, 356, 132, 168, '#cfe0d8', '#3e6b5e');
      P.windowLit(g, 66, 252, 24, 30, eve); P.windowLit(g, 118, 252, 24, 30, true);
      P.windowLit(g, 238, 272, 24, 30, eve); P.windowLit(g, 330, 238, 24, 30, eve); P.windowLit(g, 384, 238, 24, 30, true);
      // fish stall + awning
      g.fillStyle = '#6d4c2f'; g.fillRect(52, 300, 132, 56);
      g.fillStyle = '#8a6a44'; g.fillRect(44, 292, 148, 12);
      const awn = on('awning') ? '#2e7d6b' : '#c8433c';
      for (let i = 0; i < 6; i++) {
        g.fillStyle = i % 2 ? '#f3ead9' : awn;
        g.beginPath(); g.moveTo(44 + i * 25, 252); g.lineTo(69 + i * 25, 252); g.lineTo(76 + i * 25, 292); g.lineTo(38 + i * 25, 292); g.closePath(); g.fill();
      }
      g.fillStyle = '#bcd9e8';
      [[76, 322], [112, 322], [148, 322]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 15, 6, 0, 0, 7); g.fill(); });
      // inn sign
      P.sign(g, 330, 292, 1.05, on('sign') ? 'INN' : 'FISH', '#3e5a72');
      // lantern string
      P.bunting(g, 150, 96, 316, 96, eve ? ['#ffd98a', '#ffb36b', '#ffe9a8'] : ['#c8433c', '#2e7d6b', '#e8b84b', '#3e7fa6'], 40);
      if (eve) [190, 233, 276].forEach((x, i) => P.sun(g, x, 128 + (i === 1 ? 8 : 0), 7, '#ffe9a8', 'rgba(255,205,110,.45)'));
      // tall mast + pennant
      g.strokeStyle = '#5a4030'; g.lineWidth = 5;
      g.beginPath(); g.moveTo(404, 356); g.lineTo(404, 118); g.stroke();
      if (on('mastflag')) P.flag(g, 404, 170, 0.85, '#e8b84b', Math.sin(t * 4) * 2);
      if (on('boat2')) P.boat(g, 392, 352, 0.62, '#3e6b8a', '#f6efdd', null);
      P.barrel(g, 40, 430, 0.95); P.barrel(g, 78, 430, 0.95, '#8a6a44');
      if (on('barrels')) P.barrel(g, 59, 388, 0.9, '#6d4c2f');
      if (on('cat2')) P.cat(g, 176, 428, 1, '#6b4a35');
      if (on('bucket')) P.bucket(g, 286, 428, 0.95, '#c8433c');
      P.crate(g, 238, 432, 0.9);
      P.lampPost(g, 430, 438, 0.8, eve);
    },
  },
  {
    id: 'ferry', name: '3 · The Evening Ferry', times: ['08:20 — outbound', '20:05 — coming home'],
    intro: 'One crossing out, one crossing back. The deck tells the story.',
    diffs: [
      D('ring', 84, 190, 40, 'The life ring', '“Life ring turned blue-side out.”'),
      D('chair', 356, 356, 42, 'The deck chair', '“Deck chair unfolded for the sunset.”'),
      D('railgull', 250, 238, 34, 'The rail gull', '“A gull rode the rail all the way home.”'),
      D('case', 150, 392, 40, 'The suitcase', '“Brown suitcase appeared by the bench.”'),
      D('steam', 300, 330, 34, 'The coffee steam', '“Fresh coffee, still steaming.”'),
      D('ferryflag', 396, 96, 34, 'The stern flag', '“Stern flag raised for harbour.”'),
      D('rope', 206, 420, 36, 'The rope coil', '“Rope coiled neat by the cleat.”'),
      D('porthole', 120, 300, 30, 'The lit porthole', '“Cabin porthole lit amber.”'),
    ],
    paint(g, on, t) {
      const eve = on('ferryflag');
      P.sky(g, eve ? '#3a3f6e' : '#79b8de', eve ? '#a86a7e' : '#d3ecf6', eve ? '#f6b26e' : '#fdf0d0', 268);
      P.sun(g, eve ? 96 : 380, eve ? 226 : 70, eve ? 34 : 28, eve ? '#ffb36b' : '#ffd98a');
      P.cloud(g, 210, 76, 0.8, eve ? 'rgba(120,90,120,.85)' : 'rgba(255,255,255,.9)');
      P.gull(g, 140, 120); P.gull(g, 322, 104, 0.8);
      P.sea(g, 268, eve ? '#1d4462' : '#1f6284', eve ? '#3a6a8a' : '#5aa7c4', t);
      // distant lighthouse silhouette
      P.rock(g, 428, 292, 90, 34, '#4a525e', '#39414c');
      P.lighthouse(g, 428, 272, 0.42, eve);
      // deck
      g.fillStyle = '#7a5c40'; g.fillRect(0, 356, 460, 104);
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2;
      for (let y = 372; y < 460; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(460, y); g.stroke(); }
      // cabin wall
      g.fillStyle = '#e9e2d2'; g.fillRect(28, 150, 190, 206);
      g.fillStyle = '#3e6b8a'; g.fillRect(28, 150, 190, 26);
      g.fillStyle = '#f3ead9'; g.font = 'bold 17px Georgia, serif'; g.textAlign = 'center';
      g.fillText('M.V. KESTREL', 123, 169);
      P.lifeRing(g, 84, 222, 1, on('ring'));
      P.windowLit(g, 162, 222, 34, 40, true);
      // porthole
      g.fillStyle = '#8a6a3e'; g.beginPath(); g.arc(120, 302, 21, 0, 7); g.fill();
      g.fillStyle = on('porthole') ? '#ffd98a' : '#7e97a8'; g.beginPath(); g.arc(120, 302, 15, 0, 7); g.fill();
      if (on('porthole')) P.sun(g, 120, 302, 10, '#ffe9a8', 'rgba(255,205,110,.4)');
      g.fillStyle = '#4a3626'; P.roundRect(g, 168, 272, 34, 84, 6); g.fill();
      // funnel
      g.fillStyle = '#2e3742'; g.fillRect(238, 96, 44, 92);
      g.fillStyle = '#c8433c'; g.fillRect(238, 96, 44, 20);
      g.fillStyle = 'rgba(255,255,255,.75)';
      [[262, 78, 13], [282, 58, 17], [308, 40, 21]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x + Math.sin(t * 2 + x) * 3, y, r, 0, 7); g.fill(); });
      // rail
      g.strokeStyle = '#e9e2d2'; g.lineWidth = 6; g.lineCap = 'round';
      g.beginPath(); g.moveTo(218, 258); g.lineTo(460, 258); g.stroke();
      g.lineWidth = 4;
      for (let x = 232; x <= 452; x += 36) { g.beginPath(); g.moveTo(x, 258); g.lineTo(x, 356); g.stroke(); }
      g.beginPath(); g.moveTo(218, 306); g.lineTo(460, 306); g.stroke();
      if (on('railgull')) {
        g.fillStyle = '#f2f4f6'; g.beginPath(); g.ellipse(250, 240, 19, 12, -0.15, 0, 7); g.fill();
        g.beginPath(); g.arc(267, 228, 9, 0, 7); g.fill();
        g.fillStyle = '#e8a33d'; g.beginPath(); g.moveTo(275, 228); g.lineTo(288, 232); g.lineTo(275, 235); g.closePath(); g.fill();
        g.fillStyle = '#c8d2da'; g.beginPath(); g.ellipse(246, 238, 13, 7, -0.3, 0, 7); g.fill();
        g.fillStyle = '#222'; g.beginPath(); g.arc(269, 226, 2, 0, 7); g.fill();
        g.strokeStyle = '#e8a33d'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(248, 251); g.lineTo(248, 258); g.moveTo(256, 251); g.lineTo(256, 258); g.stroke();
      }
      if (on('ferryflag')) P.flag(g, 392, 150, 1, '#c8433c', Math.sin(t * 4) * 2);
      else { g.strokeStyle = '#4a4038'; g.lineWidth = 3; g.beginPath(); g.moveTo(392, 150); g.lineTo(392, 98); g.stroke(); }
      // bench + suitcase + cup table
      g.fillStyle = '#5a4030'; g.fillRect(96, 392, 120, 12); g.fillRect(104, 404, 10, 26); g.fillRect(198, 404, 10, 26);
      g.fillRect(96, 362, 120, 10);
      if (on('case')) P.suitcase(g, 150, 434, 0.95);
      g.fillStyle = '#e9e2d2'; g.fillRect(282, 344, 44, 8); g.fillRect(300, 352, 8, 44);
      P.cup(g, 304, 344, 1, on('steam'));
      if (on('chair')) P.deckChair(g, 362, 424, 1.15, '#c8553d');
      if (on('rope')) P.ropeCoil(g, 228, 436, 1.1);
      P.bucket(g, 424, 434, 0.85, '#3e7fa6');
    },
  },
  {
    id: 'pools', name: '4 · Tide Pools', times: ['09:44 — low tide', '17:30 — tide returning'],
    intro: 'The pools keep small secrets. Maren writes down every one.',
    diffs: [
      D('star', 116, 356, 38, 'The purple starfish', '“A purple starfish joined the orange one.”'),
      D('crab', 330, 392, 40, 'The crab', '“Crab out from under the ledge.”'),
      D('poolbucket', 392, 300, 34, 'The bucket colour', '“Bucket swapped blue for yellow.”'),
      D('shell', 216, 414, 32, 'The spiral shell', '“Spiral shell washed into the sand.”'),
      D('anemone', 262, 322, 34, 'The anemone', '“Anemone open, pink as a thumbprint.”'),
      D('boot', 64, 428, 34, 'The lost boot', '“One green boot, owner unknown.”'),
      D('poolgull', 352, 120, 36, 'The watching gull', '“Gull on the post, supervising.”'),
      D('fish', 168, 300, 34, 'The pool fish', '“Silver fish circling the deep pool.”'),
    ],
    paint(g, on, t) {
      const eve = on('poolgull');
      P.sky(g, eve ? '#5a6aa8' : '#8fc7e8', eve ? '#c98a8a' : '#d9f0f6', eve ? '#f6c98a' : '#fdf3d8', 210);
      P.sun(g, eve ? 76 : 392, eve ? 150 : 64, 27, eve ? '#ffb36b' : '#ffd98a');
      P.cloud(g, 150, 70, 0.85, eve ? 'rgba(140,110,140,.85)' : 'rgba(255,255,255,.92)');
      P.gull(g, 262, 92); P.gull(g, 306, 112, 0.75);
      P.sea(g, 210, '#1f6284', '#5aa7c4', t);
      P.foam(g, 230, 222, 420, 0.7);
      // sand + rocks
      g.fillStyle = '#e8d3a3'; g.beginPath();
      g.moveTo(0, 262); g.quadraticCurveTo(230, 228, 460, 268); g.lineTo(460, 460); g.lineTo(0, 460); g.closePath(); g.fill();
      g.fillStyle = 'rgba(190,160,105,.6)';
      for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i * 67) % 460, 300 + (i * 41) % 150, 2.2, 0, 7); g.fill(); }
      P.rock(g, 66, 330, 170, 96, '#6b7280', '#4e565f');
      P.rock(g, 404, 344, 180, 110, '#626b76', '#464f59');
      P.rock(g, 238, 296, 120, 52, '#717a86', '#535c66');
      // pools
      const pool = (x, y, rx, ry) => {
        const grad = g.createRadialGradient(x, y, 6, x, y, rx);
        grad.addColorStop(0, '#9fd4e8'); grad.addColorStop(1, '#3e8ab0');
        g.fillStyle = grad; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 2.5;
        g.beginPath(); g.ellipse(x, y, rx - 5, ry - 4, 0, 0.4, 2.4); g.stroke();
      };
      pool(150, 330, 92, 40); pool(330, 404, 104, 42); pool(262, 330, 52, 24);
      P.starfish(g, 92, 342, 1, '#e08a4c');
      if (on('star')) P.starfish(g, 132, 366, 0.9, '#8a5aa8');
      if (on('fish')) {
        const fx = 168 + Math.sin(t * 1.6) * 16;
        g.fillStyle = '#dfe9ee'; g.beginPath(); g.ellipse(fx, 318, 17, 7, 0, 0, 7); g.fill();
        g.beginPath(); g.moveTo(fx - 16, 318); g.lineTo(fx - 28, 310); g.lineTo(fx - 28, 326); g.closePath(); g.fill();
        g.fillStyle = '#2e4a5a'; g.beginPath(); g.arc(fx + 10, 316, 2.2, 0, 7); g.fill();
      }
      if (on('anemone')) {
        g.strokeStyle = '#e87aa8'; g.lineWidth = 4; g.lineCap = 'round';
        for (let i = 0; i < 9; i++) {
          const a = (i / 8 - 0.5) * 2.2;
          g.beginPath(); g.moveTo(262, 336);
          g.quadraticCurveTo(262 + Math.sin(a) * 16, 322, 262 + Math.sin(a) * 24, 312 - Math.cos(a) * 6); g.stroke();
        }
        g.fillStyle = '#c8557e'; g.beginPath(); g.ellipse(262, 338, 15, 7, 0, 0, 7); g.fill();
      }
      if (on('crab')) P.crab(g, 330, 404, 1.05);
      P.bucket(g, 392, 322, 0.95, on('poolbucket') ? '#e8b84b' : '#3e7fa6');
      if (on('shell')) {
        g.fillStyle = '#f2d8c9'; g.beginPath(); g.arc(216, 420, 17, 0, 7); g.fill();
        g.strokeStyle = '#c88a6a'; g.lineWidth = 3;
        [12, 8, 4].forEach((r) => { g.beginPath(); g.arc(216, 420, r, 0.5, 5.6); g.stroke(); });
      }
      if (on('boot')) {
        g.fillStyle = '#2e6b4f';
        g.fillRect(52, 392, 22, 34); P.roundRect(g, 52, 418, 40, 16, 7); g.fill();
        g.fillStyle = '#24543e'; g.fillRect(52, 392, 22, 8);
      }
      // post + gull
      g.fillStyle = '#6d4c2f'; g.fillRect(348, 140, 9, 130);
      if (on('poolgull')) {
        g.fillStyle = '#f2f4f6'; g.beginPath(); g.ellipse(352, 124, 20, 13, -0.1, 0, 7); g.fill();
        g.beginPath(); g.arc(370, 111, 9.5, 0, 7); g.fill();
        g.fillStyle = '#e8a33d'; g.beginPath(); g.moveTo(379, 111); g.lineTo(393, 115); g.lineTo(379, 118); g.closePath(); g.fill();
        g.fillStyle = '#c8d2da'; g.beginPath(); g.ellipse(348, 122, 14, 8, -0.3, 0, 7); g.fill();
        g.fillStyle = '#222'; g.beginPath(); g.arc(372, 109, 2, 0, 7); g.fill();
      }
      P.sign(g, 96, 268, 0.8, 'POOLS', '#3e6b5e');
    },
  },
  {
    id: 'signal', name: '5 · Signal Station', times: ['11:15 — flags at rest', '21:02 — night signals'],
    intro: 'Flags, lamps and one very patient cat. Read the station like Maren does.',
    diffs: [
      D('flags', 150, 120, 52, 'The signal flags', '“Flags re-hung: red over gold tonight.”'),
      D('siglamp', 392, 300, 36, 'The signal lamp', '“Signal lamp burning green.”'),
      D('scope', 300, 392, 42, 'The telescope', '“Telescope swung up to the stars.”'),
      D('door', 116, 356, 36, 'The station door', '“Door left open, light spilling out.”'),
      D('notice', 208, 300, 34, 'The notice board', '“New notice pinned: FERRY LATE.”'),
      D('antenna', 356, 92, 32, 'The antenna light', '“Antenna beacon blinking red.”'),
      D('sigcat', 196, 424, 32, 'The station cat', '“Cat on the step, on duty.”'),
      D('moonwin', 292, 252, 32, 'The round window', '“Round window lit like a small moon.”'),
    ],
    paint(g, on, t) {
      const night = on('antenna');
      P.sky(g, night ? '#1d2748' : '#6fa8d8', night ? '#3a4470' : '#c4e2f2', night ? '#7a5a72' : '#fdeecb', 340);
      if (night) {
        P.moon(g, 66, 62, 24);
        for (let i = 0; i < 36; i++) { g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.arc((i * 97) % 460, (i * 53) % 190, 1.7, 0, 7); g.fill(); }
      } else P.sun(g, 404, 64, 27);
      P.cloud(g, 250, 84, 0.75, night ? 'rgba(60,66,100,.9)' : 'rgba(255,255,255,.9)');
      P.sea(g, 340, night ? '#122e44' : '#1f6284', night ? '#24506e' : '#57a3c2', t);
      // headland
      g.fillStyle = night ? '#2c463c' : '#3e7a5e'; g.beginPath();
      g.moveTo(0, 460); g.lineTo(0, 368); g.quadraticCurveTo(200, 322, 360, 356); g.lineTo(460, 392); g.lineTo(460, 460); g.closePath(); g.fill();
      P.pine(g, 40, 392, 1); P.pine(g, 428, 404, 0.9); P.pine(g, 396, 420, 0.65);
      // station building
      P.house(g, 190, 404, 210, 128, '#e8dcc4', '#7a4a3a');
      P.windowLit(g, 140, 322, 26, 32, night);
      // round window
      g.fillStyle = '#3c4653'; g.beginPath(); g.arc(292, 252, 24, 0, 7); g.fill();
      g.fillStyle = on('moonwin') ? '#ffe9a8' : '#7e97a8'; g.beginPath(); g.arc(292, 252, 18, 0, 7); g.fill();
      if (on('moonwin')) P.sun(g, 292, 252, 12, '#fff3c4', 'rgba(255,230,160,.45)');
      g.strokeStyle = '#3c4653'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(292, 234); g.lineTo(292, 270); g.moveTo(274, 252); g.lineTo(310, 252); g.stroke();
      // door
      if (on('door')) {
        g.fillStyle = '#ffd98a'; P.roundRect(g, 100, 344, 34, 60, 8); g.fill();
        g.fillStyle = 'rgba(255,205,110,.3)'; g.beginPath();
        g.moveTo(100, 404); g.lineTo(134, 404); g.lineTo(164, 448); g.lineTo(76, 448); g.closePath(); g.fill();
        g.fillStyle = '#5a4030'; g.beginPath();
        g.moveTo(134, 344); g.lineTo(158, 356); g.lineTo(158, 416); g.lineTo(134, 404); g.closePath(); g.fill();
      } else {
        g.fillStyle = '#5a4030'; P.roundRect(g, 100, 344, 34, 60, 8); g.fill();
        g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(126, 376, 3, 0, 7); g.fill();
      }
      // notice board
      g.fillStyle = '#6d4c2f'; g.fillRect(178, 276, 62, 52);
      g.fillStyle = '#f3ead9'; g.fillRect(184, 282, 50, 40);
      g.fillStyle = '#8a7a5f';
      [290, 298, 306].forEach((y) => g.fillRect(189, y, 40, 3));
      if (on('notice')) {
        g.fillStyle = '#c8433c'; g.font = 'bold 11px Georgia, serif'; g.textAlign = 'center';
        g.fillText('FERRY', 209, 294); g.fillText('LATE!', 209, 308);
      }
      // signal mast + flags
      g.strokeStyle = '#4a4038'; g.lineWidth = 5; g.lineCap = 'round';
      g.beginPath(); g.moveTo(96, 404); g.lineTo(96, 84); g.stroke();
      g.lineWidth = 3; g.beginPath(); g.moveTo(96, 110); g.lineTo(212, 150); g.stroke();
      const cols = on('flags') ? ['#c8433c', '#e8b84b', '#2e7d6b', '#3e7fa6'] : ['#3e7fa6', '#2e7d6b', '#e8b84b', '#c8433c'];
      cols.forEach((c, i) => {
        const x = 116 + i * 26, y = 118 + i * 9;
        g.fillStyle = c; g.beginPath();
        g.moveTo(x, y); g.lineTo(x + 22, y + 4 + Math.sin(t * 3 + i) * 2); g.lineTo(x + 22, y + 20); g.lineTo(x, y + 18); g.closePath(); g.fill();
        if (i % 2 === 0) { g.fillStyle = '#f3ead9'; g.beginPath(); g.arc(x + 11, y + 10, 5, 0, 7); g.fill(); }
      });
      // antenna
      g.strokeStyle = '#39414c'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(356, 250); g.lineTo(356, 96); g.stroke();
      [120, 152, 184].forEach((y, i) => { g.beginPath(); g.moveTo(356 - 26 + i * 6, y); g.lineTo(356 + 26 - i * 6, y); g.stroke(); });
      if (on('antenna')) P.sun(g, 356, 90, 8, '#ff6b5e', 'rgba(255,90,80,.5)');
      else { g.fillStyle = '#8fa5b2'; g.beginPath(); g.arc(356, 90, 7, 0, 7); g.fill(); }
      // signal lamp on post
      P.lampPost(g, 392, 396, 0.95, true, on('siglamp') ? '#8fe8a8' : '#ffd98a');
      P.telescope(g, 300, 432, 1, on('scope') ? -0.85 : -0.15);
      if (on('sigcat')) P.cat(g, 196, 440, 1, '#3a3f4a');
      P.crate(g, 250, 440, 0.85);
      P.ropeCoil(g, 70, 442, 0.95);
    },
  },
  {
    id: 'storm', name: '6 · Storm Cove', times: ['13:40 — squall rising', '23:58 — the last log'],
    intro: 'The final entry in the logbook. The cove at its wildest — miss nothing.',
    diffs: [
      D('ship', 330, 268, 48, 'The ship’s lights', '“Ship riding out the storm, lights lit.”'),
      D('broken', 96, 380, 40, 'The broken sign', '“Cove sign snapped sideways.”'),
      D('stormlamp', 196, 352, 36, 'The cove lantern', '“Lantern lit against the dark.”'),
      D('wavemoon', 392, 84, 42, 'The hidden moon', '“Cloud swallowed the moon.”'),
      D('stormbuoy', 120, 300, 36, 'The storm buoy', '“Buoy torn loose, drifting in.”'),
      D('lightning', 150, 110, 44, 'The lightning', '“Lightning over the headland.”'),
      D('sailboat', 240, 330, 40, 'The beached boat', '“Little boat hauled up on the shingle.”'),
      D('footprints', 300, 428, 40, 'The footprints', '“Footprints in the wet sand. Mine.”'),
    ],
    paint(g, on, t) {
      const night = on('wavemoon');
      P.sky(g, night ? '#141c33' : '#46586e', night ? '#2c3854' : '#71879c', night ? '#4a4a66' : '#a8b8c2', 300);
      P.moon(g, 392, 84, 27, on('wavemoon'));
      P.cloud(g, 120, 76, 1.25, 'rgba(42,50,68,.95)');
      P.cloud(g, 300, 58, 1.05, 'rgba(52,60,80,.92)');
      P.cloud(g, 420, 140, 0.8, 'rgba(42,50,68,.9)');
      if (on('lightning')) {
        g.fillStyle = '#ffe97a'; g.beginPath();
        g.moveTo(158, 66); g.lineTo(128, 138); g.lineTo(148, 138); g.lineTo(118, 206); g.lineTo(172, 122); g.lineTo(150, 122); g.lineTo(182, 66);
        g.closePath(); g.fill();
        g.fillStyle = 'rgba(255,233,122,.18)'; g.beginPath(); g.arc(150, 130, 74, 0, 7); g.fill();
      }
      // rain
      g.strokeStyle = 'rgba(190,215,235,.5)'; g.lineWidth = 2; g.lineCap = 'round';
      for (let i = 0; i < 42; i++) {
        const x = (i * 53 + t * 160) % 500 - 20, y = (i * 71 + t * 340) % 340;
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 7, y + 17); g.stroke();
      }
      P.sea(g, 300, '#12283c', '#2c506e', t * 2);
      // big waves
      g.fillStyle = 'rgba(70,120,150,.85)';
      [[70, 330, 90], [230, 348, 110], [400, 332, 96]].forEach(([x, y, w]) => {
        g.beginPath(); g.moveTo(x - w / 2, y + 26);
        g.quadraticCurveTo(x - w / 4, y - 26, x, y - 8);
        g.quadraticCurveTo(x + w / 4, y - 30, x + w / 2, y + 26); g.closePath(); g.fill();
        P.foam(g, x, y - 14, w * 0.8, 0.9);
      });
      // ship
      g.save(); g.translate(330, 292); g.rotate(Math.sin(t * 1.4) * 0.03);
      g.fillStyle = '#232b36'; g.beginPath();
      g.moveTo(-72, 0); g.lineTo(76, 0); g.lineTo(56, 24); g.lineTo(-50, 24); g.closePath(); g.fill();
      g.fillRect(-46, -30, 74, 30); g.fillRect(34, -52, 20, 52);
      g.fillStyle = '#39414c'; g.fillRect(34, -52, 20, 12);
      if (on('ship')) {
        [-32, -12, 8].forEach((x) => { g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(x, -15, 5, 0, 7); g.fill(); });
        P.sun(g, 44, -60, 6, '#ff6b5e', 'rgba(255,90,80,.5)');
        P.sun(g, -52, -38, 6, '#8fe8a8', 'rgba(120,255,160,.4)');
      } else {
        [-32, -12, 8].forEach((x) => { g.fillStyle = '#46586e'; g.beginPath(); g.arc(x, -15, 5, 0, 7); g.fill(); });
      }
      g.restore();
      if (on('stormbuoy')) P.buoy(g, 120, 316, 1.1, '#e8b84b');
      // shingle beach
      g.fillStyle = '#6e6a62'; g.beginPath();
      g.moveTo(0, 460); g.lineTo(0, 404); g.quadraticCurveTo(230, 372, 460, 410); g.lineTo(460, 460); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.25)';
      for (let i = 0; i < 34; i++) { g.beginPath(); g.ellipse((i * 61) % 460, 414 + (i * 29) % 42, 5, 3, 0, 0, 7); g.fill(); }
      P.foam(g, 150, 404, 260, 0.65); P.foam(g, 360, 414, 200, 0.55);
      P.sign(g, 96, 448, 1, 'COVE', '#4a5a66', on('broken') ? 0.42 : 0);
      P.lampPost(g, 196, 440, 0.95, on('stormlamp'));
      if (on('sailboat')) {
        g.save(); g.translate(262, 424); g.rotate(-0.06);
        g.fillStyle = '#8a4b32'; g.beginPath();
        g.moveTo(-52, 0); g.lineTo(56, 0); g.lineTo(38, 24); g.lineTo(-34, 24); g.closePath(); g.fill();
        g.fillStyle = '#f3ead9'; g.fillRect(-52, 0, 108, 5);
        g.strokeStyle = '#5a4030'; g.lineWidth = 4;
        g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -64); g.stroke();
        g.fillStyle = '#d9cbb2'; g.beginPath();
        g.moveTo(3, -62); g.quadraticCurveTo(30, -30, 3, -6); g.closePath(); g.fill();
        g.restore();
      }
      if (on('footprints')) {
        g.fillStyle = 'rgba(40,38,34,.55)';
        [[268, 446], [292, 436], [316, 446], [340, 436]].forEach(([x, y], i) => {
          g.save(); g.translate(x, y); g.rotate(i % 2 ? 0.25 : -0.25);
          g.beginPath(); g.ellipse(0, 0, 5, 10, 0, 0, 7); g.fill(); g.restore();
        });
      }
      P.rock(g, 428, 448, 110, 62, '#4e565f', '#39414c');
      P.crab(g, 404, 442, 0.8);
    },
  },
];

export const TOTAL_DIFFS = SCENES.reduce((n, s) => n + s.diffs.length, 0);
