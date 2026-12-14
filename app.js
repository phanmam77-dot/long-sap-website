(function () {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const translations = {
    vi:{topline:'Một miền đất biên cương – nhiều câu chuyện đáng nhớ',brandTag:'ĐẤT VÀ NGƯỜI VÙNG BIÊN',navHome:'Trang chủ',navAbout:'Về Lóng Sập',navTourism:'Du lịch',navCulture:'Văn hóa',navMarket:'Nông sản',navStories:'Câu chuyện',navContact:'Kết nối',heroEyebrow:'MIỀN BIÊN CƯƠNG SƠN LA',heroTitle:'Lóng Sập<br><em>Đất và người vùng biên</em>',heroLead:'Nơi núi rừng gặp gỡ những nếp nhà, nơi bản sắc được gìn giữ qua từng câu chuyện và giá trị quê hương được nối dài.',heroExplore:'Khám phá vùng đất',heroProducts:'Nông sản quê mình',heroNote:'Ảnh minh họa cảnh quan Tây Bắc · Chờ bổ sung ảnh thực tế Lóng Sập',heroBottom:'THIÊN NHIÊN · VĂN HÓA · CON NGƯỜI',photoCaption:'SẮC MÀU MIỀN SƠN CƯỚC',aboutEyebrow:'LỜI CHÀO TỪ LÓNG SẬP',aboutTitle:'Một vùng đất<br><em>mang hồn núi rừng</em>',aboutText:'Lóng Sập là vùng đất biên giới của tỉnh Sơn La, nơi cảnh quan miền núi, đời sống bản làng và nhịp giao thương vùng biên cùng tạo nên những sắc thái riêng. Website này được xây dựng như một không gian kết nối: để giới thiệu quê hương, lưu giữ câu chuyện văn hóa và đưa nông sản địa phương đến gần hơn với người tiêu dùng.',factOne:'Vùng đất biên cương',factTwo:'Bản sắc cộng đồng',factThree:'Nông sản địa phương',aboutLink:'Tìm hiểu câu chuyện Lóng Sập',featureEyebrow:'TINH THẦN VÙNG CAO',featureTitle:'Giữ gìn điều quý<br><em>kết nối điều tốt đẹp</em>',featureText:'Mỗi bức ảnh, mỗi câu chuyện và mỗi sản phẩm đều có thể trở thành nhịp cầu đưa Lóng Sập đến gần hơn với bạn bè bốn phương.',tourEyebrow:'ĐI ĐỂ CẢM NHẬN',tourTitle:'Khám phá <em>Lóng Sập</em>',tourIntro:'Từ những cung đường vùng biên đến nhịp sống bình dị nơi bản làng – mỗi điểm dừng là một lát cắt của miền đất Sơn La.',tourCard1:'Thiên nhiên<br>vùng biên',tourCard1Text:'Núi rừng, mây trời và những cung đường mở ra cảm hứng khám phá.',tourCard2:'Nhịp sống<br>bản làng',tourCard2Text:'Gặp gỡ con người và tìm hiểu đời sống thường ngày.',tourCard3:'Hành trình<br>vùng biên',tourCard3Text:'Tìm hiểu cửa khẩu, giao lưu và những câu chuyện nơi biên giới.',tourDisclaimer:'Lưu ý: Hình ảnh trên mang tính minh họa, không khẳng định là ảnh chụp tại các địa điểm cụ thể ở xã Lóng Sập. Thông tin điểm đến và hướng dẫn di chuyển sẽ được cập nhật sau khi xác minh thực địa.',cultureEyebrow:'BẢN SẮC ĐƯỢC TRAO TRUYỀN',cultureTitle:'Văn hóa<br><em>là ký ức của một vùng đất</em>',cultureText:'Những nếp sinh hoạt, tiếng nói, trang phục, món ăn và câu chuyện của các cộng đồng dân tộc làm nên chiều sâu văn hóa nơi miền biên viễn. Hãy cùng ghi lại bằng sự trân trọng, lắng nghe và tôn trọng tiếng nói của chính người dân địa phương.',cultureButton:'Đọc những câu chuyện',marketEyebrow:'TỪ ĐẤT LÀNH ĐẾN MỌI NHÀ',marketTitle:'Gian hàng <em>nông sản quê mình</em>',marketIntro:'Tìm hiểu các nhóm sản phẩm, câu chuyện mùa vụ và tiêu chí chọn mua minh bạch. Mỗi mặt hàng chỉ trở thành sản phẩm chào bán sau khi xác minh người cung cấp, nguồn gốc và giá.',marketNote:'Các thẻ hiện là hồ sơ giới thiệu mẫu, chưa phải hàng đang bán. Nguồn gốc, giá, mùa vụ và người cung cấp phải được xác minh trước khi nhận đơn.',marketLink:'Gửi yêu cầu đặt hàng',sellerEyebrow:'NGƯỜI LÀM RA SẢN PHẨM',sellerTitle:'Gặp gỡ <em>người Lóng Sập</em>',sellerIntro:'Hộ gia đình, tổ hợp tác và hợp tác xã có thể gửi thông tin để xây dựng hồ sơ giới thiệu. Chỉ công khai sau khi xác minh và được chủ thể đồng ý.',sellerSample:'MỜI HỘ SẢN XUẤT ĐĂNG KÝ',sellerName:'Mời hộ sản xuất đăng ký',sellerDesc:'Gửi thông tin sản phẩm và câu chuyện sản xuất. Hồ sơ sẽ được xác minh và chỉ công khai khi có sự đồng ý.',sellerTag1:'Nông sản địa phương',sellerTag2:'Kết nối trực tiếp',sellerCta:'Bạn là hộ sản xuất hoặc hợp tác xã tại Lóng Sập?',sellerCtaLink:'Đăng ký giới thiệu sản phẩm',storiesEyebrow:'GÓC KỂ CHUYỆN',storiesTitle:'Những điều làm nên <em>Lóng Sập</em>',storiesIntro:'Không chỉ là điểm đến, Lóng Sập còn là những con người, ký ức và giá trị được vun đắp qua nhiều thế hệ.',storyType1:'ĐẤT & NGƯỜI',storyTitle1:'Một miền biên cương trong câu chuyện hôm nay',storyText1:'Giới thiệu vùng đất, con người và những đổi thay qua góc nhìn của cộng đồng địa phương.',storyType2:'VĂN HÓA',storyTitle2:'Gìn giữ bản sắc từ những điều bình dị',storyText2:'Ghi chép phong tục, tri thức bản địa và câu chuyện do người dân chia sẻ.',storyType3:'NÔNG SẢN',storyTitle3:'Hành trình của một sản phẩm quê hương',storyText3:'Từ mùa vụ, bàn tay người làm đến hành trình đưa sản phẩm tới khách hàng.',orderEyebrow:'KẾT NỐI VỚI NGƯỜI SẢN XUẤT',orderTitle:'Bạn muốn tìm<br><em>nông sản Lóng Sập?</em>',orderText:'Gửi thông tin quan tâm. Website sẽ giúp bạn chuẩn bị nội dung yêu cầu để liên hệ với người bán. Ở phiên bản thử nghiệm, biểu mẫu chưa tự gửi dữ liệu lên máy chủ.',orderContactText:'Khi có thông tin liên hệ chính thức, chúng tôi sẽ cập nhật số điện thoại, Zalo và email tại đây.',formTitle:'Gửi yêu cầu đặt hàng',formName:'Họ và tên',formPhone:'Số điện thoại',formProduct:'Sản phẩm quan tâm',formChoose:'Chọn sản phẩm',formQuantity:'Số lượng dự kiến',formAddress:'Địa chỉ nhận hàng',formNote:'Ghi chú',formConsent:'Tôi đồng ý để thông tin này được sử dụng nhằm phản hồi yêu cầu đặt hàng.',formSubmit:'Tạo nội dung yêu cầu',contactEyebrow:'CÙNG GÓP SỨC XÂY DỰNG',contactTitle:'Một không gian chung<br><em>cho những giá trị quê hương</em>',contactText:'Bạn có hình ảnh, câu chuyện, thông tin điểm đến hoặc sản phẩm muốn giới thiệu? Hãy kết nối để cùng xây dựng nội dung chính xác, tôn trọng cộng đồng và hữu ích cho người xem.',contactButton:'Gửi lời nhắn',contactEmailNote:'Email hiện là địa chỉ mẫu; vui lòng thay bằng email quản trị trước khi xuất bản.',footerLine:'Kể câu chuyện quê hương · Kết nối con người · Lan tỏa giá trị bản địa',backTop:'Lên đầu trang ↑',footerDisclaimer:'Website cộng đồng độc lập, không phải cổng thông tin điện tử của cơ quan nhà nước.',modalEyebrow:'YÊU CẦU ĐÃ ĐƯỢC TẠO',modalTitle:'Nội dung đặt hàng',copyOrder:'Sao chép nội dung',modalHelp:'Hãy gửi nội dung đã sao chép qua Zalo, email hoặc kênh liên hệ của người bán. Chưa có đơn hàng nào được gửi tự động.',chooseAlert:'Vui lòng chọn sản phẩm.'},
    en:{topline:'A borderland of mountains, people and stories',brandTag:'LAND & PEOPLE OF THE BORDERLAND',navHome:'Home',navAbout:'About Long Sap',navTourism:'Explore',navCulture:'Culture',navMarket:'Local products',navStories:'Stories',navContact:'Connect',heroEyebrow:'SON LA BORDERLAND',heroTitle:'Long Sap<br><em>Land and people of the borderland</em>',heroLead:'Where mountains meet village life, traditions live through stories, and local values find new connections.',heroExplore:'Explore the region',heroProducts:'Discover local products',heroNote:'Illustrative Northwest landscape · Authentic Long Sap photos to be added',heroBottom:'NATURE · CULTURE · PEOPLE',photoCaption:'COLORS OF THE HIGHLANDS',aboutEyebrow:'A GREETING FROM LONG SAP',aboutTitle:'A land<br><em>shaped by the mountains</em>',aboutText:'Long Sap is a borderland in Son La Province, where mountain landscapes, village life and cross-border connections create a distinctive character. This website is designed as a shared space to introduce the homeland, preserve cultural stories and bring local products closer to consumers.',factOne:'A borderland region',factTwo:'Community heritage',factThree:'Local products',aboutLink:'Discover the story of Long Sap',featureEyebrow:'THE SPIRIT OF THE HIGHLANDS',featureTitle:'Preserve what matters<br><em>connect what is good</em>',featureText:'Every photograph, story and local product can become a bridge connecting Long Sap with visitors and friends from near and far.',tourEyebrow:'TRAVEL WITH CURIOSITY',tourTitle:'Discover <em>Long Sap</em>',tourIntro:'From borderland roads to the quiet rhythm of village life, every stop offers a glimpse into Son La.',tourCard1:'Borderland<br>landscapes',tourCard1Text:'Mountains, clouds and scenic roads invite exploration.',tourCard2:'Village<br>life',tourCard2Text:'Meet local people and learn about everyday life.',tourCard3:'A borderland<br>journey',tourCard3Text:'Learn about the border gate, exchange and stories of the frontier.',tourDisclaimer:'Note: These are illustrative images, not verified photographs of specific places in Long Sap Commune. Destination details and travel guidance will be added after local verification.',cultureEyebrow:'HERITAGE PASSED DOWN',cultureTitle:'Culture<br><em>is a place’s living memory</em>',cultureText:'Daily customs, language, clothing, food and stories of ethnic communities shape the cultural depth of this borderland. We aim to document them with care, by listening to and respecting local voices.',cultureButton:'Read the stories',marketEyebrow:'FROM LOCAL LAND TO EVERY HOME',marketTitle:'The <em>local produce market</em>',marketIntro:'Explore products, learn about their origins and connect with producers. The listings below are sample content for this first design.',marketNote:'Products, prices, seasons and seller details must be verified before official publication.',marketLink:'Send an order enquiry',sellerEyebrow:'THE PEOPLE BEHIND THE PRODUCTS',sellerTitle:'Meet the <em>people of Long Sap</em>',sellerIntro:'Each producer can have a profile to share their story, introduce products and make it easier for customers to get in touch.',sellerSample:'SAMPLE PROFILE',sellerName:'Producer registration',sellerDesc:'Submit your product and production story. Profiles are checked and published only with consent.',sellerTag1:'Local produce',sellerTag2:'Direct connection',sellerCta:'Are you a producer or cooperative in Long Sap?',sellerCtaLink:'Register to feature your products',storiesEyebrow:'STORY CORNER',storiesTitle:'What makes <em>Long Sap</em>',storiesIntro:'Long Sap is more than a destination. It is a place shaped by people, memories and values passed through generations.',storyType1:'LAND & PEOPLE',storyTitle1:'A borderland through today’s stories',storyText1:'Introduce the place, its people and local change through community perspectives.',storyType2:'CULTURE',storyTitle2:'Keeping heritage alive in everyday life',storyText2:'Document customs, local knowledge and stories shared by residents.',storyType3:'LOCAL PRODUCTS',storyTitle3:'The journey of a product from home',storyText3:'From the growing season and producers’ hands to the customer.',orderEyebrow:'CONNECT WITH LOCAL PRODUCERS',orderTitle:'Looking for<br><em>Long Sap products?</em>',orderText:'Send your enquiry details. This website will prepare a message for contacting the seller. In this prototype, the form does not send data to a server automatically.',orderContactText:'Official phone, Zalo and email details will be added here once confirmed.',formTitle:'Send an order enquiry',formName:'Full name',formPhone:'Phone number',formProduct:'Product of interest',formChoose:'Select a product',formQuantity:'Estimated quantity',formAddress:'Delivery address',formNote:'Notes',formConsent:'I agree that this information may be used to respond to my order enquiry.',formSubmit:'Prepare enquiry',contactEyebrow:'BUILD THIS TOGETHER',contactTitle:'A shared space<br><em>for local values</em>',contactText:'Have photos, stories, destination details or products to share? Get in touch so we can build accurate, respectful and useful content together.',contactButton:'Send a message',contactEmailNote:'The email address is a placeholder. Replace it with the administrator’s email before publishing.',footerLine:'Tell local stories · Connect people · Share local values',backTop:'Back to top ↑',footerDisclaimer:'An independent community website, not an official government information portal.',modalEyebrow:'ENQUIRY PREPARED',modalTitle:'Order enquiry details',copyOrder:'Copy enquiry',modalHelp:'Send the copied message through Zalo, email or the seller’s contact channel. No order has been transmitted automatically.',chooseAlert:'Please select a product.'}
  };

  const fallbackProducts = [
    { id: 'seasonal', nameVi: 'Nông sản theo mùa', nameEn: 'Seasonal produce', descriptionVi: 'Sản phẩm theo mùa vụ do các hộ địa phương giới thiệu.', descriptionEn: 'Seasonal produce introduced by local households.', categoryVi: 'Theo mùa', categoryEn: 'Seasonal', price: 0, cover: '', imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=85', published: true, isSample: true, verified: false },
    { id: 'processed', nameVi: 'Nông sản chế biến', nameEn: 'Processed local foods', descriptionVi: 'Các sản phẩm sơ chế, chế biến và đóng gói tại địa phương.', descriptionEn: 'Locally prepared, processed and packaged products.', categoryVi: 'Chế biến', categoryEn: 'Processed', price: 0, cover: '', imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85', published: true, isSample: true, verified: false },
    { id: 'specialty', nameVi: 'Đặc sản bản địa', nameEn: 'Regional specialties', descriptionVi: 'Đặc sản và sản phẩm mang câu chuyện của vùng đất.', descriptionEn: 'Regional specialties with a story rooted in the land.', categoryVi: 'Đặc sản', categoryEn: 'Specialty', price: 0, cover: '', imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=85', published: true, isSample: true, verified: false }
  ];
  const fallbackDestinations = [
    { id: 'border-nature', nameVi: 'Thiên nhiên vùng biên', nameEn: 'Borderland landscapes', descriptionVi: 'Núi rừng, mây trời và những cung đường gợi cảm hứng khám phá.', descriptionEn: 'Mountains, clouds and scenic roads invite exploration.', categoryVi: 'Thiên nhiên', categoryEn: 'Nature', imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85', published: true, isSample: true },
    { id: 'village-life', nameVi: 'Nhịp sống bản làng', nameEn: 'Village life', descriptionVi: 'Gặp gỡ con người và tìm hiểu đời sống thường ngày.', descriptionEn: 'Meet local people and learn about everyday life.', categoryVi: 'Cộng đồng', categoryEn: 'Community', imageUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85', published: true, isSample: true },
    { id: 'border-journey', nameVi: 'Hành trình vùng biên', nameEn: 'A borderland journey', descriptionVi: 'Tìm hiểu câu chuyện giao lưu và đời sống nơi biên giới.', descriptionEn: 'Explore stories of exchange and life along the border.', categoryVi: 'Vùng biên', categoryEn: 'Borderland', imageUrl: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=85', published: true, isSample: true }
  ];
  const fallbackProducers = [
    { id: 'sample-producer', nameVi: 'Hộ sản xuất địa phương', nameEn: 'Local producer household', introVi: 'Hồ sơ minh họa. Chỉ cập nhật thông tin thật sau khi có sự đồng ý của chủ hộ.', introEn: 'Sample profile. Add real details only after obtaining the producer’s consent.', villageVi: 'Chưa cập nhật bản', villageEn: 'Village to be confirmed', tagsVi: ['Nông sản địa phương', 'Kết nối trực tiếp'], tagsEn: ['Local produce', 'Direct connection'], published: true, isSample: true, consentConfirmed: false, showContact: false }
  ];
  const fallbackStories = [
    { id: 'land-and-people', categoryVi: 'ĐẤT & NGƯỜI', categoryEn: 'LAND & PEOPLE', titleVi: 'Một miền biên cương trong câu chuyện hôm nay', titleEn: 'A borderland through today’s stories', excerptVi: 'Giới thiệu vùng đất, con người và những đổi thay qua góc nhìn của cộng đồng địa phương.', excerptEn: 'Introduce the place, its people and local change through community perspectives.', published: true, isSample: true },
    { id: 'living-culture', categoryVi: 'VĂN HÓA', categoryEn: 'CULTURE', titleVi: 'Gìn giữ bản sắc từ những điều bình dị', titleEn: 'Keeping heritage alive in everyday life', excerptVi: 'Ghi chép phong tục, tri thức bản địa và câu chuyện do người dân chia sẻ.', excerptEn: 'Document customs, local knowledge and stories shared by residents.', published: true, isSample: true },
    { id: 'local-products', categoryVi: 'NÔNG SẢN', categoryEn: 'LOCAL PRODUCTS', titleVi: 'Hành trình của một sản phẩm quê hương', titleEn: 'The journey of a local product', excerptVi: 'Từ mùa vụ, bàn tay người làm đến hành trình đưa sản phẩm tới khách hàng.', excerptEn: 'From the growing season and producers’ hands to the customer.', published: true, isSample: true }
  ];

  let products = fallbackProducts;
  let destinations = fallbackDestinations;
  let producers = fallbackProducers;
  let stories = fallbackStories;
  let lang = 'vi';

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const text = (vi, en) => lang === 'vi' ? (vi || en || '') : (en || vi || '');
  const visible = (items) => (Array.isArray(items) ? items : []).filter((item) => item && item.published !== false);
  const imagePath = (item) => {
    const source = item.cover || item.imageUrl || item.image || '';
    if (!source) return '';
    if (/^(https?:|data:|blob:)/i.test(source)) return source;
    return new URL(String(source).replace(/^\/+/, ''), document.baseURI).href;
  };
  const imageMarkup = (item, alt, className = '') => {
    const src = imagePath(item);
    if (!src) return `<div class="content-image-placeholder ${className}" aria-label="${escapeHTML(alt)}">LÓNG SẬP</div>`;
    return `<img class="${escapeHTML(className)}" src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy" onerror="this.style.display='none'">`;
  };
  const formatPrice = (price, unit) => {
    const amount = Number(price);
    if (!Number.isFinite(amount) || amount <= 0) return lang === 'vi' ? 'Liên hệ người bán' : 'Contact seller';
    return `${new Intl.NumberFormat(lang === 'vi' ? 'vi-VN' : 'en-US').format(amount)} ${lang === 'vi' ? '₫' : 'VND'}${unit ? ` / ${escapeHTML(unit)}` : ''}`;
  };

  async function loadList(path, fallback) {
    try {
      const response = await fetch(path, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Cannot load ${path}: ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error(`${path} must contain a JSON array`);
      return data;
    } catch (error) {
      console.warn(error);
      return fallback;
    }
  }

  function renderProducts() {
    const grid = $('#productGrid');
    if (!grid) return;
    const items = visible(products);
    if (!items.length) {
      grid.innerHTML = `<p class="content-empty">${lang === 'vi' ? 'Sản phẩm đang được cập nhật.' : 'Products are being updated.'}</p>`;
      return;
    }
    grid.innerHTML = items.map((product) => {
      const name = text(product.nameVi, product.nameEn);
      const description = text(product.descriptionVi, product.descriptionEn);
      const category = text(product.categoryVi, product.categoryEn);
      const sampleLabel = product.isSample ? (lang === 'vi' ? 'Mẫu minh họa' : 'Sample') : category;
      const verification = product.isSample
        ? (lang === 'vi' ? 'Dữ liệu minh họa – chưa phải sản phẩm chào bán' : 'Illustrative data – not an active product listing')
        : (product.verified ? (lang === 'vi' ? 'Thông tin đã xác minh' : 'Information verified') : (lang === 'vi' ? 'Thông tin đang chờ xác minh' : 'Awaiting verification'));
      return `<article class="product-card">
        <div class="product-image">${imageMarkup(product, name)}<span class="product-tag">${escapeHTML(sampleLabel)}</span></div>
        <div class="product-body"><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description)}</p>
          <div class="product-meta"><span>${escapeHTML(formatPrice(product.price, product.unit))}</span><button type="button" data-product="${escapeHTML(product.id)}">${lang === 'vi' ? 'Gửi yêu cầu' : 'Enquire'} ↗</button></div>
          <small class="content-verification">${escapeHTML(verification)}</small>
        </div>
      </article>`;
    }).join('');
    $$('[data-product]', grid).forEach((button) => button.addEventListener('click', () => {
      const select = $('#orderProduct');
      if (select) select.value = button.dataset.product;
      $('#order')?.scrollIntoView({ behavior: 'smooth' });
      select?.focus();
    }));
  }

  function renderSelect() {
    const select = $('#orderProduct');
    if (!select) return;
    const selected = select.value;
    select.innerHTML = `<option value="">${escapeHTML(translations[lang].formChoose)}</option>` + visible(products).map((product) => `<option value="${escapeHTML(product.id)}">${escapeHTML(text(product.nameVi, product.nameEn))}</option>`).join('');
    select.value = selected;
  }

  function renderDestinations() {
    const grid = $('#destinationGrid');
    if (!grid) return;
    const items = visible(destinations).slice(0, 6);
    grid.innerHTML = items.map((item, index) => {
      const name = text(item.nameVi, item.nameEn);
      const description = text(item.descriptionVi, item.descriptionEn);
      const category = text(item.categoryVi, item.categoryEn);
      const note = text(item.noteVi, item.noteEn);
      return `<article class="tour-card ${index === 0 ? 'tour-card-large' : ''}">
        ${imageMarkup(item, name)}
        <div class="tour-overlay"><span class="card-kicker">${String(index + 1).padStart(2, '0')} / ${escapeHTML(category || (lang === 'vi' ? 'ĐIỂM ĐẾN' : 'DESTINATION'))}</span><h3>${escapeHTML(name)}</h3><p>${escapeHTML(description)}</p>${item.isSample ? `<small class="tour-sample-note">${escapeHTML(note || (lang === 'vi' ? 'Nội dung minh họa, cần xác minh.' : 'Illustrative content; verification required.'))}</small>` : ''}</div>
      </article>`;
    }).join('') || `<p class="content-empty">${lang === 'vi' ? 'Điểm đến đang được cập nhật.' : 'Destinations are being updated.'}</p>`;
  }

  function renderProducers() {
    const grid = $('#producerGrid');
    if (!grid) return;
    const items = visible(producers);
    grid.innerHTML = items.map((producer) => {
      const name = text(producer.nameVi, producer.nameEn);
      const intro = text(producer.introVi, producer.introEn);
      const village = text(producer.villageVi, producer.villageEn);
      const tags = text(producer.tagsVi, producer.tagsEn);
      const initials = name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || '').join('').toUpperCase() || 'LS';
      const canShowContact = producer.showContact === true && producer.consentConfirmed === true && !producer.isSample && producer.phone;
      const contact = canShowContact ? `<a class="producer-contact" href="tel:${escapeHTML(String(producer.phone).replace(/[^+\d]/g, ''))}">${lang === 'vi' ? 'Gọi người sản xuất' : 'Call producer'} ↗</a>` : '';
      const sample = producer.isSample ? `<span class="seller-label">${lang === 'vi' ? 'HỒ SƠ MINH HỌA' : 'SAMPLE PROFILE'}</span>` : `<span class="seller-label">${lang === 'vi' ? 'HỘ SẢN XUẤT / HTX' : 'PRODUCER / COOPERATIVE'}</span>`;
      const tagMarkup = Array.isArray(tags) ? tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join('') : '';
      return `<article class="seller-card"><div class="seller-avatar">${escapeHTML(initials)}</div><div class="seller-info">${sample}<h3>${escapeHTML(name)}</h3><p>${escapeHTML(intro)}${village ? ` · ${escapeHTML(village)}` : ''}</p><div class="seller-tags">${tagMarkup}</div>${contact}</div><a class="seller-arrow" href="#contact" aria-label="${lang === 'vi' ? 'Liên hệ' : 'Contact'}">↗</a></article>`;
    }).join('') || `<p class="content-empty">${lang === 'vi' ? 'Hồ sơ hộ sản xuất đang được cập nhật.' : 'Producer profiles are being updated.'}</p>`;
  }

  function renderStoryBody(source) {
    const lines = String(source || '').split(/\r?\n/);
    return lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith('## ')) return `<h3>${escapeHTML(trimmed.slice(3))}</h3>`;
      if (trimmed.startsWith('**') && trimmed.endsWith('**')) return `<p><strong>${escapeHTML(trimmed.slice(2, -2))}</strong></p>`;
      if (/^\d+\. /.test(trimmed)) return `<p class="story-list-item">${escapeHTML(trimmed.replace(/^\d+\. /, ''))}</p>`;
      const linkPattern = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g;
      let safe = escapeHTML(trimmed).replace(linkPattern, '<a href="$2" target="_blank" rel="noopener noreferrer">$1 ↗</a>');
      safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return `<p>${safe}</p>`;
    }).join('');
  }

  function openStory(story) {
    const modal = $('#storyModal');
    if (!modal) return;
    $('#storyModalCategory').textContent = text(story.categoryVi, story.categoryEn);
    $('#storyModalTitle').textContent = text(story.titleVi, story.titleEn);
    $('#storyModalBody').innerHTML = renderStoryBody(text(story.bodyVi, story.bodyEn) || text(story.excerptVi, story.excerptEn));
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#storyModalClose')?.focus();
  }

  function closeStory() {
    const modal = $('#storyModal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderStories() {
    const grid = $('#storyGrid');
    if (!grid) return;
    const items = visible(stories).slice(0, 9);
    grid.innerHTML = items.map((story, index) => `<article class="story-card">
      <div class="story-number">${String(index + 1).padStart(2, '0')}</div>
      <span>${escapeHTML(text(story.categoryVi, story.categoryEn))}</span>
      <h3>${escapeHTML(text(story.titleVi, story.titleEn))}</h3>
      <p>${escapeHTML(text(story.excerptVi, story.excerptEn))}</p>
      ${story.isSample ? `<small class="story-sample-note">${lang === 'vi' ? 'Nội dung minh họa' : 'Sample content'}</small>` : ''}
      <button class="story-read" type="button" data-story="${escapeHTML(story.id)}">${lang === 'vi' ? 'Đọc câu chuyện' : 'Read story'} <span>↗</span></button>
    </article>`).join('') || `<p class="content-empty">${lang === 'vi' ? 'Câu chuyện đang được cập nhật.' : 'Stories are being updated.'}</p>`;
    $$('[data-story]', grid).forEach((button) => button.addEventListener('click', () => {
      const story = items.find((item) => item.id === button.dataset.story);
      if (story) openStory(story);
    }));
  }

  function renderAllContent() {
    renderProducts();
    renderSelect();
    renderDestinations();
    renderProducers();
    renderStories();
  }

  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (translations[lang][key]) element.innerHTML = translations[lang][key];
    });
    $('#langSwitch').innerHTML = lang === 'vi'
      ? '<span class="lang-active">VI</span><span class="lang-divider">/</span><span>EN</span>'
      : '<span>VI</span><span class="lang-divider">/</span><span class="lang-active">EN</span>';
    const adminLink = $('#adminLink');
    if (adminLink) adminLink.textContent = lang === 'vi' ? 'Quản trị nội dung ↗' : 'Content management ↗';
    renderAllContent();
  }

  $('#storyModalClose')?.addEventListener('click', closeStory);
  $('#storyModal')?.addEventListener('click', (event) => { if (event.target.id === 'storyModal') closeStory(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeStory(); });

  $('#langSwitch')?.addEventListener('click', () => setLang(lang === 'vi' ? 'en' : 'vi'));
  const nav = $('#mainNav');
  const toggle = $('#menuToggle');
  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('#mainNav a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }));

  $('#year').textContent = new Date().getFullYear();
  renderAllContent();

  const modal = $('#orderModal');
  const summary = $('#orderSummary');
  let orderText = '';
  $('#orderForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const product = products.find((item) => item.id === form.get('product'));
    if (!product) {
      $('#formStatus').textContent = translations[lang].chooseAlert;
      return;
    }
    const producer = producers.find((item) => item.id === product.producerId);
    const productName = text(product.nameVi, product.nameEn);
    const producerName = producer ? text(producer.nameVi, producer.nameEn) : '';
    const lines = lang === 'vi'
      ? ['YÊU CẦU ĐẶT HÀNG – LÓNG SẬP', 'Họ tên: ' + form.get('name'), 'Điện thoại: ' + form.get('phone'), 'Sản phẩm: ' + productName, 'Số lượng: ' + form.get('quantity'), 'Người sản xuất: ' + (producerName || 'Chưa xác định'), 'Địa chỉ: ' + (form.get('address') || 'Chưa cung cấp'), 'Ghi chú: ' + (form.get('note') || 'Không có')]
      : ['ORDER ENQUIRY – LONG SAP', 'Name: ' + form.get('name'), 'Phone: ' + form.get('phone'), 'Product: ' + productName, 'Quantity: ' + form.get('quantity'), 'Producer: ' + (producerName || 'Not specified'), 'Address: ' + (form.get('address') || 'Not provided'), 'Notes: ' + (form.get('note') || 'None')];
    orderText = lines.join('\n');
    summary.textContent = orderText;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    $('#formStatus').textContent = '';
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  $('#modalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });
  $('#copyOrder')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      $('#copyOrder').textContent = lang === 'vi' ? 'Đã sao chép ✓' : 'Copied ✓';
    } catch (error) {
      const area = document.createElement('textarea');
      area.value = orderText;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      $('#copyOrder').textContent = lang === 'vi' ? 'Đã sao chép ✓' : 'Copied ✓';
    }
  });

  (async function loadCmsContent() {
    const [productData, destinationData, producerData, storyData] = await Promise.all([
      loadList('products.json', fallbackProducts),
      loadList('destinations.json', fallbackDestinations),
      loadList('producers.json', fallbackProducers),
      loadList('stories.json', fallbackStories)
    ]);
    products = productData;
    destinations = destinationData;
    producers = producerData;
    stories = storyData;
    renderAllContent();
  })();
})();
