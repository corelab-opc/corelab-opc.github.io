import { doc, experiments, img } from './components.js';
import { diagram } from '../lab/diagrams.js';
import { introScript } from '../lib/intro.js';

export const storyPages = {};
const chapter = (index, body, { cls = '', image = '' } = {}) =>
  `<article class="chapter ${cls}" data-chapter="${index}" data-state="${index ? 'next' : 'on'}"><div class="chapter-text">${body}</div>${image}</article>`;
const still = (name, alt, extra = 'loading="lazy"') => `<div class="chapter-still">${img(name, alt, '', extra)}</div>`;

// Scroll positions of the chapters and experiments, in hundredths of the viewport height.
const stops = [0, 95, 190, 285, 385, 470, 525, 580, 635, 690, 745, 800];

const kitStory = `
<section class="kit-story" id="hop-kit" aria-label="Mở hộp kit CoreLab">
 <div class="story-frame">
  <div class="stage"></div>
  ${chapter(
    0,
    `<p class="contest">${img('hcmut', 'Trường Đại học Bách khoa, ĐHQG-HCM')}<span>OPC 2026</span></p>
    <h1 class="soft"><span>Phòng thí nghiệm</span> <span>nằm trong</span> <span><em>một chiếc hộp</em></span></h1>
    <p class="journey-place"><a class="journey" href="./story.html"><span>Theo dõi hành trình CoreLab</span></a></p>
    <p>Bộ dụng cụ đơn giản, để học sinh lớp 10 tự tay lắp ráp và thí nghiệm</p>
    <p class="actions"><a class="button" href="./virtual-lab.html">Trải nghiệm trên web</a><a class="button button-quiet" href="./donate.html">Góp quỹ bộ kit</a></p>`,
    {
      cls: 'opening',
      image: still(
        'kit-hero',
        'Hộp kit thí nghiệm Vật Lí 10 của CoreLab, kích thước 30 × 20 × 5 cm',
        'fetchpriority="high"',
      ),
    },
  )}
  ${chapter(
    1,
    `<h2>Mở nắp hộp <br>Chạm ngay sổ tay</h2>
    <p>Quyển sổ gồm 12 trang, phần lý thuyết bám sát SGK Vật lí 10 (bộ sách <i>Kết nối tri thức</i>).</p>
    <p>Mỗi chủ đề thí nghiệm đều có <b>1 câu hỏi gợi mở</b>, <b>6 bước làm</b> và <b>1 bảng số liệu</b> để tự ghi chép — kèm checklist dụng cụ để không bị thất lạc.</p>`,
    { image: still('kit-open', 'Hộp kit mở nắp, sổ tay nằm trên cùng') },
  )}
  ${chapter(
    2,
    `<h2>Toàn đồ dùng <br>quen thuộc</h2>
    <dl class="counts"><div><dt>xe lăn bìa carton</dt><dd>× 2</dd></div><div><dt>đai ốc M8</dt><dd>× 10</dd></div><div><dt>dây thun</dt><dd>× 6</dd></div><div><dt>đinh ghim</dt><dd>× 6</dd></div><div><dt>kẹp giấy</dt><dd>× 4</dd></div><div><dt>thước nhựa 20 cm</dt><dd>× 1</dd></div><div><dt>tâm quay từ nắp chai</dt><dd>× 1</dd></div></dl>`,
    {
      cls: 'right',
      image: still('kit-inside', 'Bên trong hộp: hai xe lăn, tâm quay, que, bút lông, túi B, túi C và thước nhựa'),
    },
  )}
  ${chapter(
    3,
    `<h2>Tận dụng những vật dụng tái chế</h2>
    <p>Xe lăn và tâm quay làm từ bìa carton thừa, nắp chai và ống hút. Nhiều món khác được mua mới. Tất cả đều được gói gọn trong một chiếc hộp chỉ cao 5 cm.</p>`,
    { image: still('kit-layers', 'Ba lớp của hộp kit tách rời: tấm nền, dụng cụ, sổ tay') },
  )}
  ${chapter(
    4,
    `<h2>Dựng hộp lên có ngay bảng đo</h2>
    <p>Tích hợp bảng đo cho các thí nghiệm cần độ chính xác.</p>`,
    { cls: 'board', image: still('kit-board', 'Hộp kit dựng trên cạnh dài, mặt đáy là bảng kẻ vạch') },
  )}
  ${chapter(
    5,
    `<h2>Gồm 6 chủ đề thí nghiệm</h2>
    <ol class="contents">${experiments
      .map(
        (e, i) =>
          `<li data-experiment="${e.id}"${i ? '' : ' data-on'}><button type="button"><b>${i + 1}</b><span>${e.name}</span><small>${e.book}</small></button><div><strong>${e.name}, ${e.book}</strong><p>${e.hook}</p><a href="./simulation.html?bai=${e.id}">Làm thí nghiệm này</a></div>${still(e.id, e.alt)}</li>`,
      )
      .join('')}</ol>`,
    { cls: 'six' },
  )}
  <nav class="story-ruler" aria-label="Các phần của hộp kit"><i data-needle></i>${['Hộp kit', 'Mở nắp', 'Đồ bên trong', 'Đồ tái chế', 'Bảng đo', 'Sáu thí nghiệm'].map((name, i) => `<a href="#phan-${i}"${i ? '' : ' aria-current="step"'}><b>${i}</b><span>${name}</span></a>`).join('')}</nav>
 </div>
 ${stops.map((top, i) => `<span class="story-stop" style="--top:${top}"${i < 6 ? ` id="phan-${i}"` : ''}></span>`).join('')}
</section>`;

const reading = `
<section class="reading-band" id="doc-so" aria-labelledby="reading-title">
 <div class="reading-board" data-reading-board aria-hidden="true">${img('reading-2', '', '', 'loading="lazy"')}</div>
 <div class="reading-head">
  <h2 class="soft" id="reading-title">Treo thêm đai ốc <br><em>Sợi thun sẽ dài bao nhiêu?</em></h2>
 </div>
 <div class="reading-foot">
  <p class="hang-hint" id="hang-hint">Chọn số đai ốc muốn treo:</p>
  <div class="hang" role="group" aria-labelledby="hang-hint">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-nut="${i + 1}" aria-pressed="${i < 2}" aria-label="Treo ${Math.max(2, i + 1)} đai ốc"></button>`).join('')}<p><b data-count>2</b> đai ốc</p></div>
  <p class="length" role="status"><span>ℓ =</span> <b data-length>7,60</b> <span>cm</span></p>
  <p class="delta" data-delta>Đây là mốc. Hãy treo thêm.</p>
 </div>
 <div class="big-ruler" data-big-ruler><svg aria-hidden="true"></svg><div class="big-delta" aria-hidden="true"><b></b></div><div class="big-needle" aria-hidden="true"></div></div>
</section>`;

const paper = `
<section class="paper-screen" aria-labelledby="paper-title">
 <div class="paper-text">
  <h2 id="paper-title">Làm thử thí nghiệm <br>trên mô hình 3D</h2>
  <p>Bạn có thể sử dụng để xem trước cách đo ở bộ kit. Nhưng nếu bạn chưa có bộ kit? Bạn vẫn có thể làm đủ mọi bước ngay trên web.</p>
  <p>Bởi vì phòng thí nghiệm ảo giữ nguyên bảng đo, số đai ốc và Bảng 1 đến Bảng 6 như trong sổ tay. Kéo vạch đỏ để xem sự khác biệt giữa sổ tay và mô hình 3D.</p>
  <p class="actions"><a class="button" href="./virtual-lab.html">Vào phòng thí nghiệm ảo</a></p>
 </div>
 <figure class="wipe" data-wipe style="--cut:36%"><div class="wipe-3d">${img('board-front', 'Mô hình 3D thí nghiệm định luật Hooke, nhìn thẳng', '', 'loading="lazy"')}</div><div class="wipe-paper" aria-hidden="true">${diagram('dinh-luat-hooke', { n: 6 })}</div><i aria-hidden="true"></i><input type="range" min="0" max="100" value="36" aria-label="So sánh hình trong sổ tay với mô hình 3D"><figcaption><span>Hình sổ tay</span><span>Mô hình 3D</span></figcaption></figure>
</section>`;

const mission = `
<section class="mission" id="su-menh" aria-labelledby="mission-title">
 <h2 id="mission-title">Học Vật lí bằng chính <em>đôi tay mình</em></h2>
 <div class="track" data-track><div class="track-stage" aria-hidden="true"><picture><source media="(max-width: 760px)" srcset="./assets/web/carts-narrow.webp">${img('carts', '', '', 'loading="lazy"')}</picture></div><p>Kéo một xe rồi thả tay. <button type="button">Đẩy xe 1</button></p></div>
 <div class="mission-body">
  <div class="lead"><p>CoreLab là dự án cộng đồng OPC 2026</p><p>Chúng mình tin rằng học sinh nào cũng xứng đáng được tự tay làm thí nghiệm — dù ngôi trường của bạn có phòng thực hành hay không.</p></div>
  <dl>
   <div><dt>Với học sinh</dt><dd>Tự lắp, tự đo, sai thì tháo ra làm lại. Số liệu trong phiếu là số của chính bạn.</dd></div>
   <div><dt>Với giáo viên</dt><dd>Mỗi thí nghiệm ghi rõ phần lý thuyết nằm ở bài nào, trang nào trong SGK, có sẵn nguyên nhân sai số và câu hỏi để thảo luận.</dd></div>
   <div><dt>Với người ủng hộ</dt><dd>Khoản góp dùng để làm bộ kit cho lớp học. Tổng quỹ chỉ tính những khoản đã xác nhận với ngân hàng.</dd></div>
  </dl>
 </div>
 <h3 class="lid-title" id="lid-title">6 chủ đề thí nghiệm</h3>
 <ul class="lid-row" aria-labelledby="lid-title">${experiments.map((e) => `<li><a href="./simulation.html?bai=${e.id}">${e.icon}<span>${e.name}</span></a></li>`).join('')}</ul>
</section>`;

const giving = `
<section class="giving" aria-labelledby="giving-title">
 <h2 id="giving-title">Mỗi đóng góp nhỏ, <br>thêm một hộp kit được trao đi</h2>
 <div class="giving-card"><div class="giving-total" data-fund><p>Đã xác nhận với ngân hàng tới lúc này</p><p class="money" data-fund-total>…</p><p data-fund-note role="status">Đang tải số liệu quỹ</p></div>
 <p class="actions"><a class="button button-warm" href="./donate.html">Ủng hộ bộ kit</a><a class="text-link" href="./fund.html">Thông tin quỹ CoreLab</a></p></div>
 <div class="giving-field" data-lamp>${img('class-boxes', '', '', 'loading="lazy"')}${img('class-boxes-given', '', '', 'loading="lazy"')}</div>
</section>`;

storyPages['index.html'] = doc(
  'Bộ kit thí nghiệm Vật lí 10',
  'index.html',
  kitStory + reading + paper + mission + giving,
  'class="home"',
  {
    head: `<script>${introScript}</script><style>@media (prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style><link rel="preload" as="image" href="./assets/web/kit-hero.webp" type="image/webp">`,
  },
);
