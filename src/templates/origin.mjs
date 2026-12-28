// story.html: why CoreLab exists. The storyboard and the reasons behind it are in docs/ORIGIN-STORY.md.
import { doc, img } from './components.js';
import { articles, paper, report } from './origin-sources.mjs';
import { diagram } from '../lab/diagrams.js';

const percent = (value) => value.toLocaleString('vi-VN');
const day = (iso) => iso.split('-').reverse().map(Number).join('/');
const out = (url, label, about) =>
  `<a class="text-link" href="${url}" target="_blank" rel="noopener">${label}<span class="sr-only">: ${about} (mở tab mới)</span></a>`;
const still = (name, alt) => `<div class="o-still">${img(name, alt, '', 'loading="lazy"')}</div>`;

const chapters = [
  ['mo-dau', 'Chạm vào khoa học'],
  ['dieu-kien', 'Khi điều kiện chưa đồng đều'],
  ['tiet-hoc', 'Báo chí nói gì'],
  ['cau-hoi', 'Một câu hỏi'],
  ['uoc-mo', 'Điều chúng mình hướng tới'],
  ['bat-dau', 'Bắt đầu thử'],
];
const header = `<a class="skip-link" href="#main">Đến nội dung chính</a><header class="o-header"><a class="brand" href="./index.html" aria-label="CoreLab, trang chủ">${img('emblem', '')}<span>CoreLab</span></a><p>Chạm vào khoa học</p><a class="o-skip" href="./index.html">Bỏ qua giới thiệu</a></header>`;
const plumb = `<nav class="plumb" aria-label="Các phần của câu chuyện"><i class="plumb-line" aria-hidden="true"></i><i class="plumb-nut" aria-hidden="true"></i>${chapters.map(([id, name], i) => `<a href="#${id}"${i ? '' : ' aria-current="step"'}><b>${i}</b><span>${name}</span></a>`).join('')}</nav>`;

const opening = `
<section class="o-scene o-open" id="mo-dau" data-scene="open" style="--beats:2">
 <div class="o-frame">
  <div class="o-slot" data-slot>
   <div class="sheet" aria-hidden="true"><p><b>6</b>Thí nghiệm định luật Hooke</p><small>9 / 12</small></div>
   <div class="o-figure" data-figure>${diagram('dinh-luat-hooke', { n: 6 })}</div>
   <button class="o-touch" type="button" data-touch><span>Chạm vào đây</span></button>
   <button class="o-turn" type="button" data-turn aria-label="Kéo để xoay hộp, hoặc dùng phím mũi tên"><svg viewBox="0 0 48 24" aria-hidden="true"><path d="M4 9c4 11 36 11 40 0M4 9l-1 8M4 9l7 3M44 9l1 8M44 9l-7 3"/></svg>Kéo để xoay hộp</button>
  </div>
  <div class="o-beat" data-beat="0" data-on>
   <h1><span>Có những điều ta</span> <span>không thể hiểu</span> <span>chỉ bằng cách</span> <span>nhìn</span></h1>
   <p class="o-cue"><a href="#nho-va-hieu">Cuộn để khám phá</a></p>
  </div>
  <div class="o-beat" data-beat="1" id="nho-va-hieu">
   <p class="o-formula" aria-label="F bằng k nhân delta l"><span aria-hidden="true">F = k·|Δℓ|</span></p>
   <p class="o-say">Công thức và định luật <br>đều có thể học thuộc</p>
   <p class="o-say strong">Nhưng muốn hiểu thật, bạn phải tự đặt câu hỏi và trải nghiệm</p>
  </div>
 </div>
</section>`;

// One hundred squares, like the 1 × 1 cm grid on the box: a square is one percent of what schools need.
const share = report.levels.at(-1)[1];
const squares = Array.from({ length: 100 }, (_, i) => {
  const part = Math.min(1, Math.max(0, share - i));
  return part
    ? `<rect x="${i % 10}" y="${Math.floor(i / 10)}" width="${Number(part.toFixed(2))}" height="1" style="--i:${i}"/>`
    : '';
}).join('');
const gridLines = Array.from({ length: 11 }, (_, i) => `M${i} 0V10M0 ${i}H10`).join('');
const gridNumbers = Array.from({ length: 11 }, (_, i) =>
  [i && `<text x="-.22" y="${i + 0.12}" text-anchor="end">${i * 10}</text>`].filter(Boolean).join(''),
).join('');
const data = `
<section class="o-data" id="dieu-kien" aria-labelledby="data-title">
 <h2 id="data-title">Khi điều kiện <br>học tập chưa đồng&nbsp;đều</h2>
 <figure class="o-squares" data-watch>
  <svg viewBox="-1.05 -.35 11.5 10.7" role="img" aria-label="Lưới 100 ô vuông. 38,73 ô được tô, phần còn lại để trống.">
   <rect class="kraft" x="-1" y="-.3" width="11.4" height="10.6"/><rect class="paper" x="-.8" y="-.1" width="11" height="10.2"/>
   <g class="filled">${squares}</g><path class="lines" d="${gridLines}"/><g class="numbers">${gridNumbers}</g>
  </svg>
 </figure>
 <div class="o-number"><p class="o-big"><span class="sr-only">38,73%</span><span aria-hidden="true" data-count="${share}">${percent(share)}</span><i aria-hidden="true">%</i></p><p>Tỷ lệ đáp ứng nhu cầu thiết bị dạy học tối thiểu ở cấp THPT</p></div>
 <div class="o-why">
  <p>Với môn học thực nghiệm như Vật lí, một cuốn sách giáo khoa là chưa đủ. Đọc về các hiện tượng và tự ta quan sát nó là hai thế giới hoàn toàn khác nhau.</p>
  <p class="strong">Học sinh không thiếu sự tò mò <br>Các bạn chỉ thiếu một bộ dụng cụ để thử nghiệm</p>
 </div>
 <div class="o-levels" data-watch>
  <h3>Cùng báo cáo, theo từng cấp học</h3>
  <dl>${[...report.levels, ['Trung bình cả nước', report.average]].map(([name, value], i) => `<div${name === 'THPT' ? ' class="here"' : i === 4 ? ' class="all"' : ''}><dt>${name}</dt><dd><i style="--v:${value}" aria-hidden="true"></i><b>${percent(value)}%</b></dd></div>`).join('')}</dl>
  <div class="o-axis" aria-hidden="true">${[0, 25, 50, 75, 100].map((v) => `<span style="--v:${v}">${v}</span>`).join('')}</div>
 </div>
 <div class="o-source"><p><b>Nguồn:</b> Báo cáo <cite>${report.title}</cite>, ${report.publisher} (${report.date.split('-').reverse().join('/')}), ${report.where}. ${out(report.url, 'Mở báo cáo gốc', 'PDF, trang 33')}</p></div>
</section>`;

// Each card is the real article page; its headline is repeated as text because it gets small on a phone.
const clip = (id) => {
  const a = articles[id];
  return `<article class="clip clip-${id}"><i class="pin" aria-hidden="true"></i><a class="clip-shot" href="${a.url}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${img('press-' + id, '', '', 'loading="lazy"')}</a><div class="clip-text"><p class="clip-mast"><b>${a.publisher}</b><time datetime="${a.date}">${day(a.date)}</time></p><h3>${a.title}</h3><p>${a.summary}</p><p class="clip-link">${out(a.url, 'Đọc bài báo gốc', a.publisher)}</p></div></article>`;
};
const press = `
<section class="o-press" id="tiet-hoc" aria-labelledby="press-title">
 <h2 id="press-title">Góc nhìn báo chí về <br><em>thực trạng dạy chay, học chay</em></h2>
 <div class="o-wall" data-watch>
  ${clip('nld')}
  ${clip('giaoduc')}
  ${clip('vov')}
 </div>
 <h2 class="o-turn">Những thầy cô và học sinh <br><em>tự làm dụng cụ</em></h2>
 <div class="o-wall o-makers" data-watch>
  ${clip('dantri')}
  ${clip('thoidai')}
 </div>
 <p class="o-paper"><b>Đọc thêm</b> ${paper.author}, <cite>${paper.title}</cite>, ${paper.journal}. ${out(paper.url, 'Xem bài nghiên cứu', paper.title)}</p>
</section>`;

const things = ['Một chiếc hộp carton', 'Đai ốc và dây thun', 'Xe tái chế', 'Sổ tay CoreLab'];
const question = `
<section class="o-scene o-room" id="cau-hoi" data-scene="room" style="--beats:7" aria-labelledby="question">
 <div class="o-frame">
  <div class="o-slot" data-slot></div>
  <div class="o-beat" data-beat="0"><h2 id="question">Phòng thí nghiệm có nhất thiết phải là một căn phòng?</h2></div>
  <div class="o-beat" data-beat="1">
   <p class="o-say">Chúng ta vốn quen với hình ảnh một căn phòng rộng với dãy bàn dài và tủ đầy dụng cụ.</p>
   ${still('room-lines', 'Bản vẽ nét một phòng thí nghiệm nhìn từ trên cao: bảng có hình vẽ, năm bàn đặt dụng cụ, ghế tròn và tủ kính')}
  </div>
  <div class="o-beat" data-beat="2">
   <p class="o-say strong">Nhưng liệu những vật dụng ngay quanh ta có thể tạo nên một bộ thí nghiệm thực sự?</p>
   <p class="o-say">Từ câu hỏi ấy, hành trình của CoreLab chính thức bắt đầu!</p>
   ${still('room-kit', 'Hộp kit CoreLab mở nắp, đặt đúng vị trí của căn phòng trong bản vẽ')}
  </div>
  <div class="o-beat o-things" data-beat="3 4 5 6">
   <h3>CoreLab bắt đầu từ:</h3>
   <ul>${things.map((thing, i) => `<li data-thing="${i + 3}">${thing}</li>`).join('')}</ul>
   <p>Quan trọng nhất là cơ hội được tự tay thử</p>
  </div>
 </div>
</section>`;

const mission = `
<section class="o-mission" id="uoc-mo" aria-labelledby="mission-title">
 <h2 id="mission-title">Mọi học sinh đều xứng đáng được tự tay khám phá khoa học</h2>
 <p class="o-dream">Vì khoa học không bắt đầu từ một phòng lab hiện đại, mà từ khoảnh khắc bạn tò mò muốn thử</p>
 <dl>
  <div><dt>CoreLab</dt><dd>Bộ kit thực nghiệm kèm nền tảng web và sổ tay hướng dẫn chi tiết.</dd></div>
  <div><dt>Mục tiêu</dt><dd>Mang thiết bị thí nghiệm đến với các em học sinh tại các khu vực khó khăn.</dd></div>
  <div><dt>Định hướng</dt><dd>Mở rộng và phát triển sản phẩm đến các trường học khu vực lân cận.</dd></div>
 </dl>
 <div class="o-help">
  <h3>Chọn đồng hành ngay cùng CoreLab:</h3>
  <ul>
   <li><b>Góp ý cho trang web:</b> Trải nghiệm và <a href="./contact.html">gửi nhận xét</a> để CoreLab hoàn thiện hơn.</li>
   <li><b>Truyền thông:</b> Giới thiệu cho bạn bè và các thầy cô dạy Vật lí về CoreLab.</li>
   <li><b>Góp quỹ bộ kit:</b> Chung tay để CoreLab tận tay trao tặng những bộ dụng cụ thí nghiệm đến các bạn học sinh khó khăn. Bạn có thể theo dõi minh bạch cách <a href="./fund.html">quỹ được ghi nhận và sử dụng</a>.</li>
  </ul>
 </div>
</section>`;

const ending = `
<section class="o-scene o-end" id="bat-dau" data-scene="end" style="--beats:1.6" aria-labelledby="end-title">
 <div class="o-frame">
  <div class="o-slot" data-slot>${still('kit-hero', 'Hộp kit thí nghiệm Vật Lí 10 của CoreLab đã đóng nắp')}</div>
  <div class="o-beat" data-on>
   <h2 id="end-title"><span>Mở hộp ra</span> <span>là bắt đầu được</span></h2>
   <p>CoreLab chưa thể giúp được mọi lớp học, nhưng mỗi một bộ kit trao đi là thêm một nhóm học sinh được tự tay làm thí nghiệm.</p>
   <p class="actions"><a class="button" href="./index.html">Khám phá bộ kit CoreLab</a><a class="button button-quiet" href="./virtual-lab.html">Làm thử thí nghiệm</a></p>
   <p class="o-give"><a class="text-link" href="./donate.html">Đồng hành cùng CoreLab</a></p>
  </div>
 </div>
</section>`;

export const originPages = {
  'story.html': doc(
    'Chạm vào khoa học',
    'story.html',
    `<div class="origin"><div class="o-stage" aria-hidden="true"></div>${opening + data + press + question + mission + ending}</div>`,
    'class="origin-page"',
    {
      head: '<link rel="stylesheet" href="../src/styles/origin.css">',
      foot: false,
      header: header + plumb,
      about:
        'Vì sao có CoreLab: câu chuyện về điều kiện học thực hành, những người tự làm dụng cụ, và một phòng thí nghiệm nằm trong chiếc hộp carton',
    },
  ),
};
