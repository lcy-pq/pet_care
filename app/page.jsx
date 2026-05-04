'use client';

import { useEffect, useRef, useState } from "react";

const SLIDE_COUNT = 3;

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isCarouselPaused, setIsCarouselPaused] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const bookingFormRef = useRef(null);

  function showSlide(index) {
    setActiveSlide((index + SLIDE_COUNT) % SLIDE_COUNT);
  }

  function showPreviousSlide() {
    setActiveSlide((current) => (current - 1 + SLIDE_COUNT) % SLIDE_COUNT);
  }

  function showNextSlide() {
    setActiveSlide((current) => (current + 1) % SLIDE_COUNT);
  }

  function pauseCarousel() {
    setIsCarouselPaused(true);
  }

  function resumeCarousel() {
    setIsCarouselPaused(false);
  }

  function handleBookingSubmit(event) {
    event.preventDefault();
    setBookingSubmitted(true);

    window.setTimeout(() => {
      setBookingSubmitted(false);
      bookingFormRef.current?.reset();
    }, 2200);
  }

  useEffect(() => {
    if (isCarouselPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % SLIDE_COUNT);
    }, 4800);

    return () => window.clearInterval(timer);
  }, [isCarouselPaused]);

  return (
    <>
      <header className="topbar">
          <div className="shell nav">
            <a className="brand" href="#top" aria-label="泡泡爪 Paw Spa 首页">
              <span className="brand-mark" aria-hidden="true">
                <svg width="25" height="25" viewBox="0 0 24 24" fill="none">
                  <path d="M8.4 10.8c1.08 0 1.95-.98 1.95-2.18S9.48 6.44 8.4 6.44 6.45 7.42 6.45 8.62s.87 2.18 1.95 2.18Zm7.2 0c1.08 0 1.95-.98 1.95-2.18s-.87-2.18-1.95-2.18-1.95.98-1.95 2.18.87 2.18 1.95 2.18ZM5.18 15.5c.9.38 1.62-.12 2.32-.6.66-.46 1.31-.91 2.13-.6.63.24.96.88 1.28 1.48.38.72.75 1.4 1.59 1.4s1.2-.68 1.59-1.4c.32-.6.65-1.24 1.28-1.48.82-.31 1.47.14 2.13.6.7.48 1.42.98 2.32.6 1.08-.46 1.3-1.78.44-2.75-1.74-1.95-4.23-3.23-7.76-3.23s-6.02 1.28-7.76 3.23c-.86.97-.64 2.29.44 2.75Z" fill="currentColor"/>
                </svg>
              </span>
              <strong>泡泡爪 <span>Paw Spa Grooming</span></strong>
            </a>
            <nav className="nav-links" aria-label="主导航">
              <a href="#services">服务</a>
              <a href="#price">价格</a>
              <a href="#process">流程</a>
              <a href="#environment">店内环境</a>
              <a href="#reviews">评价</a>
              <a href="#booking">预约</a>
            </nav>
            <a className="btn" href="#booking">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 3v3M17 3v3M4.5 9h15M6.5 5h11A2.5 2.5 0 0 1 20 7.5v10A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              立即预约
            </a>
          </div>
        </header>
      
        <main id="top">
          <section className="hero" aria-labelledby="hero-title">
            <div className="shell hero-grid">
              <div>
                <p className="eyebrow">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 3 9.9 8.4 4 9l4.55 3.8L7.2 18.7 12 15.55l4.8 3.15-1.35-5.9L20 9l-5.9-.6L12 3Z" fill="currentColor"/>
                  </svg>
                  犬猫友好 · 透明护理 · 一宠一消毒
                </p>
                <h1 id="hero-title">把洗澡这件事，变成宠物愿意来的小放松。</h1>
                <p className="hero-copy">泡泡爪 Paw Spa 为城市家庭提供宠物精洗、毛发修剪、皮肤护理和接送预约。全程低压安抚，按体型与毛况给出清晰报价。</p>
                <div className="hero-actions">
                  <a className="btn" href="#booking">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    预约洗护
                  </a>
                  <a className="btn secondary" href="#price">查看价格</a>
                </div>
                <div className="quick-facts" aria-label="门店亮点">
                  <div className="fact">
                    <strong>45-90 分钟</strong>
                    <span>常规洗护时长</span>
                  </div>
                  <div className="fact">
                    <strong>1 对 1</strong>
                    <span>美容师陪伴护理</span>
                  </div>
                  <div className="fact">
                    <strong>8 年+</strong>
                    <span>主理人洗护经验</span>
                  </div>
                </div>
              </div>
      
              <div className="hero-art" aria-label="宠物洗护场景插画">
                <svg viewBox="0 0 560 560" role="img" aria-labelledby="art-title art-desc">
                  <title id="art-title">一只小狗在泡泡浴缸中洗护</title>
                  <desc id="art-desc">明亮的宠物洗护店，浴缸、泡泡、毛巾和护理用品组成的场景。</desc>
                  <defs>
                    <linearGradient id="wall" x1="0" x2="1" y1="0" y2="1">
                      <stop offset="0" stopColor="#e5f7ff"/>
                      <stop offset=".55" stopColor="#f4fbfb"/>
                      <stop offset="1" stopColor="#fff3d7"/>
                    </linearGradient>
                    <linearGradient id="tub" x1="0" x2="1">
                      <stop offset="0" stopColor="#2aa89b"/>
                      <stop offset="1" stopColor="#85b967"/>
                    </linearGradient>
                    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="150%">
                      <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#16212a" floodOpacity=".16"/>
                    </filter>
                  </defs>
                  <rect width="560" height="560" fill="url(#wall)"/>
                  <path d="M0 384c68-18 122-15 172 4 62 24 122 30 190-5 58-30 122-38 198-9v186H0V384Z" fill="#dff4ff"/>
                  <g opacity=".8">
                    <circle cx="80" cy="88" r="22" fill="#fff"/>
                    <circle cx="462" cy="88" r="30" fill="#fff"/>
                    <circle cx="498" cy="126" r="11" fill="#fff"/>
                    <circle cx="120" cy="124" r="9" fill="#fff"/>
                  </g>
                  <g transform="translate(62 72)" filter="url(#softShadow)">
                    <rect x="324" y="12" width="96" height="126" rx="8" fill="#fff"/>
                    <rect x="341" y="36" width="62" height="16" rx="8" fill="#ff725e"/>
                    <rect x="341" y="68" width="44" height="12" rx="6" fill="#2aa89b"/>
                    <rect x="341" y="94" width="54" height="12" rx="6" fill="#ffc44d"/>
                    <path d="M354 141h36v34h-36z" fill="#d4eef0"/>
                    <rect x="36" y="295" width="396" height="92" rx="46" fill="url(#tub)"/>
                    <rect x="74" y="242" width="320" height="104" rx="52" fill="#fff"/>
                    <path d="M96 290c18 26 64 43 136 43s122-17 140-43v52H96v-52Z" fill="#dff4ff"/>
                    <g fill="#fff" stroke="#dce7e9" strokeWidth="3">
                      <circle cx="98" cy="229" r="24"/>
                      <circle cx="139" cy="222" r="31"/>
                      <circle cx="185" cy="228" r="25"/>
                      <circle cx="303" cy="224" r="31"/>
                      <circle cx="348" cy="235" r="22"/>
                      <circle cx="381" cy="260" r="18"/>
                    </g>
                    <g transform="translate(150 94)">
                      <path d="M42 88c-28-38-8-72 28-64 17 4 26 19 28 35 16-8 35-6 49 7 25 23 13 68-24 79-34 10-62-12-81-57Z" fill="#8a5d3b"/>
                      <path d="M37 100c-23-16-24-47-4-64 15-13 35-10 49 2 20-18 52-19 74 1 28 25 22 77-10 102-32 25-85 16-109-41Z" fill="#c9854f"/>
                      <path d="M68 56c16-17 48-18 67 0 19 18 18 52-2 70-20 17-50 16-67-2-17-18-16-50 2-68Z" fill="#f1c493"/>
                      <path d="M34 58c-23-22-39-14-42 5-4 26 22 45 43 33 10-6 9-27-1-38Z" fill="#8a5d3b"/>
                      <path d="M157 57c22-22 39-14 42 5 4 26-22 46-43 34-10-6-9-28 1-39Z" fill="#8a5d3b"/>
                      <circle cx="72" cy="85" r="6" fill="#16212a"/>
                      <circle cx="119" cy="85" r="6" fill="#16212a"/>
                      <path d="M92 100c3-5 10-5 13 0 2 5-2 11-7 11s-9-6-6-11Z" fill="#16212a"/>
                      <path d="M79 116c11 14 28 14 39 0" fill="none" stroke="#16212a" strokeWidth="5" strokeLinecap="round"/>
                      <circle cx="56" cy="102" r="12" fill="#fff" opacity=".66"/>
                      <circle cx="136" cy="104" r="10" fill="#fff" opacity=".66"/>
                    </g>
                    <g fill="#fff" opacity=".96">
                      <circle cx="158" cy="162" r="15"/>
                      <circle cx="198" cy="140" r="10"/>
                      <circle cx="292" cy="148" r="13"/>
                      <circle cx="330" cy="178" r="9"/>
                      <circle cx="121" cy="174" r="8"/>
                    </g>
                    <g transform="translate(36 86)">
                      <rect x="0" y="160" width="42" height="132" rx="21" fill="#ff725e"/>
                      <rect x="8" y="149" width="26" height="24" rx="8" fill="#ffc44d"/>
                      <rect x="11" y="193" width="20" height="58" rx="10" fill="#fff" opacity=".38"/>
                    </g>
                    <g transform="translate(372 216)">
                      <path d="M58 0c16 18 22 44 15 72-4 16-17 26-33 25-15-1-26-13-28-28C8 43 23 17 58 0Z" fill="#ff725e"/>
                      <path d="M51 17c8 12 10 28 6 43" stroke="#fff" strokeWidth="7" strokeLinecap="round" opacity=".7"/>
                    </g>
                  </g>
                </svg>
                <div className="tag">
                  <span className="icon" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13.5 9.5 18 19 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <span>护理后发送照片与注意事项 <small>皮肤、毛结、耳道状态同步反馈</small></span>
                </div>
              </div>
            </div>
          </section>
      
          <section id="services" className="services" aria-labelledby="services-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">SERVICES</p>
                  <h2 id="services-title">常用洗护服务</h2>
                </div>
                <p>按宠物年龄、毛量、皮肤状态和性格安排护理节奏。首次到店会先做 5 分钟适应观察。</p>
              </div>
              <div className="service-grid">
                <article className="service-card">
                  <div>
                    <span className="icon" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M7 14c-2.2-2.5-1.7-5.7.7-7.4 2.1-1.5 4.7-.9 6.3 1 1.5-1.9 4.2-2.5 6.3-1 2.4 1.7 2.9 4.9.7 7.4l-7 7-7-7Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                    </span>
                    <h3>犬猫精洗</h3>
                    <p>清洁、吹干、梳毛、耳眼护理、脚底毛与指甲基础处理。</p>
                  </div>
                </article>
                <article className="service-card">
                  <div>
                    <span className="icon" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 20 20 4M14 4l6 6M4 14l6 6M12 12l-2-2M16 8l-2-2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    </span>
                    <h3>造型修剪</h3>
                    <p>泰迪圆头、比熊棉花糖、博美轮廓、猫咪局部修毛。</p>
                  </div>
                </article>
                <article className="service-card">
                  <div>
                    <span className="icon" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 21s7-4.4 7-11V5l-7-3-7 3v5c0 6.6 7 11 7 11Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                    </span>
                    <h3>皮毛护理</h3>
                    <p>干痒、浮毛、打结、泪痕、油脂分泌旺盛等状态分级护理。</p>
                  </div>
                </article>
                <article className="service-card">
                  <div>
                    <span className="icon" aria-hidden="true">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 12h16M6 8h12M8 16h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M7 4h10l3 8-3 8H7l-3-8 3-8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>
                    </span>
                    <h3>接送预约</h3>
                    <p>3 公里内可约接送，独立航空箱转运，到店前后实时通知。</p>
                  </div>
                </article>
              </div>
            </div>
          </section>
      
          <section id="price" className="price" aria-labelledby="price-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">PRICE</p>
                  <h2 id="price-title">清晰报价</h2>
                </div>
                <p>以下为常规毛况参考价。严重打结、皮肤问题、攻击性或超大体型会先沟通再护理。</p>
              </div>
              <div className="price-grid">
                <article className="price-card">
                  <h3>小型犬精洗</h3>
                  <p>适合 10kg 内犬只</p>
                  <div className="money">¥88 <small>起</small></div>
                  <ul className="list">
                    <li>基础清洁与吹干</li>
                    <li>耳眼护理与指甲</li>
                    <li>脚底毛、肛门腺</li>
                  </ul>
                </article>
                <article className="price-card featured">
                  <h3>猫咪舒缓洗护</h3>
                  <p>预约制，控制同场宠物数量</p>
                  <div className="money">¥138 <small>起</small></div>
                  <ul className="list">
                    <li>低噪吹干与安抚</li>
                    <li>浮毛梳理与耳眼护理</li>
                    <li>护理后状态反馈</li>
                  </ul>
                </article>
                <article className="price-card">
                  <h3>洗剪造型套餐</h3>
                  <p>适合需要轮廓修剪的犬只</p>
                  <div className="money">¥198 <small>起</small></div>
                  <ul className="list">
                    <li>精洗全套项目</li>
                    <li>脸部、身体造型</li>
                    <li>毛结处理建议</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
      
          <section id="process" className="process" aria-labelledby="process-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">PROCESS</p>
                  <h2 id="process-title">洗护流程</h2>
                </div>
                <p>每只宠物独立建档，记录毛况、敏感点和偏好，减少重复沟通。</p>
              </div>
              <div className="steps">
                <article className="step">
                  <span className="step-num">1</span>
                  <h3>到店评估</h3>
                  <p>确认体重、毛结、皮肤、耳道和情绪状态。</p>
                </article>
                <article className="step">
                  <span className="step-num">2</span>
                  <h3>分区清洁</h3>
                  <p>根据皮毛状态选择温和浴液，避开敏感部位。</p>
                </article>
                <article className="step">
                  <span className="step-num">3</span>
                  <h3>低压吹护</h3>
                  <p>控制风力与温度，边吹边梳，降低应激。</p>
                </article>
                <article className="step">
                  <span className="step-num">4</span>
                  <h3>交付反馈</h3>
                  <p>发送护理照片，说明皮肤、毛结和居家护理建议。</p>
                </article>
              </div>
            </div>
          </section>
      
          <section id="environment" className="environment" aria-labelledby="environment-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">SPACE</p>
                  <h2 id="environment-title">店内环境</h2>
                </div>
                <p>以高端宠物洗护店标准规划接待、洗护、交付等待三个功能区域，犬猫分区、动线清晰，兼顾卫生与安抚体验。</p>
              </div>
              <div
                className="environment-carousel"
                data-carousel
                aria-roledescription="carousel"
                aria-label="店内环境轮播图"
                onMouseEnter={pauseCarousel}
                onMouseLeave={resumeCarousel}
                onFocus={pauseCarousel}
                onBlur={resumeCarousel}
              >
                <div className="environment-track" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
                  <article className="environment-slide" aria-label="1 / 3 接待与精品零售区">
                    <img src="/assets/environment/reception-retail.png" alt="中国高端宠物洗护店的接待台与精品零售区" />
                    <div className="environment-caption">
                      <h3>接待与精品零售区</h3>
                      <p>浅木、柔光与玻璃隔断营造清爽第一印象，护理用品分区陈列，初次到店也能快速了解服务。</p>
                    </div>
                  </article>
                  <article className="environment-slide" aria-label="2 / 3 洗护护理区">
                    <img src="/assets/environment/grooming-care.png" alt="中国高端宠物洗护店的明亮洗护护理区" />
                    <div className="environment-caption">
                      <h3>洗护护理区</h3>
                      <p>不锈钢洗护台、升降美容台与独立吹护设备集中布置，一宠一消毒，流程专业可见。</p>
                    </div>
                  </article>
                  <article className="environment-slide" aria-label="3 / 3 交付等待区">
                    <img src="/assets/environment/handoff-lounge.png" alt="中国高端宠物洗护店的交付等待区与犬猫友好休息空间" />
                    <div className="environment-caption">
                      <h3>交付等待区</h3>
                      <p>舒适沙发、独立观察休息区和安静交付台，让家长等待更从容，也让宠物洗后恢复更放松。</p>
                    </div>
                  </article>
                </div>
                <button className="carousel-control prev" type="button" data-carousel-prev aria-label="上一张店内环境图" onClick={showPreviousSlide}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button className="carousel-control next" type="button" data-carousel-next aria-label="下一张店内环境图" onClick={showNextSlide}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className="carousel-dots" role="tablist" aria-label="选择店内环境图片">
                  <button type="button" data-carousel-dot aria-label="显示接待与精品零售区" aria-selected={activeSlide === 0} onClick={() => showSlide(0)}></button>
                  <button type="button" data-carousel-dot aria-label="显示洗护护理区" aria-selected={activeSlide === 1} onClick={() => showSlide(1)}></button>
                  <button type="button" data-carousel-dot aria-label="显示交付等待区" aria-selected={activeSlide === 2} onClick={() => showSlide(2)}></button>
                </div>
              </div>
            </div>
          </section>
      
          <section id="reviews" className="reviews" aria-labelledby="reviews-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">REVIEWS</p>
                  <h2 id="reviews-title">顾客反馈</h2>
                </div>
                <p>附近社区老客复购较多，节假日前建议提前 2-3 天预约。</p>
              </div>
              <div className="review-grid">
                <article className="review">
                  <div className="stars" aria-label="五星评价">★★★★★</div>
                  <h3>“胆小猫也能洗完。”</h3>
                  <p>美容师会先让猫熟悉环境，吹风也分段来，回家没有躲床底。</p>
                  <strong>橘子家长</strong>
                </article>
                <article className="review">
                  <div className="stars" aria-label="五星评价">★★★★★</div>
                  <h3>“价格讲得很明白。”</h3>
                  <p>打结加收提前说明，修完的脸型很自然，不会过度推销。</p>
                  <strong>奶盖家长</strong>
                </article>
                <article className="review">
                  <div className="stars" aria-label="五星评价">★★★★★</div>
                  <h3>“接送很省心。”</h3>
                  <p>到店、开始洗、洗完都会发消息，适合工作日没空接送。</p>
                  <strong>豆包家长</strong>
                </article>
              </div>
            </div>
          </section>
      
          <section id="booking" className="booking" aria-labelledby="booking-title">
            <div className="shell">
              <div className="section-head">
                <div>
                  <p className="eyebrow">BOOKING</p>
                  <h2 id="booking-title">预约到店</h2>
                </div>
                <p>提交后门店会在营业时间内确认档期。急单请直接电话联系。</p>
              </div>
              <div className="booking-grid">
                <aside className="contact-panel" aria-label="门店信息">
                  <h3>泡泡爪 Paw Spa</h3>
                  <p>上海市普陀区宜川路街道陕西北路 1620 号<br />电话：021-6688-1024</p>
                  <div className="hours">
                    <div><span>周一至周五</span><span>10:00-20:00</span></div>
                    <div><span>周六至周日</span><span>09:30-21:00</span></div>
                    <div><span>节假日</span><span>需提前预约</span></div>
                  </div>
                  <div className="map" aria-label="泡泡爪 Paw Spa 上海市宜川路街道陕西北路1620号位置示意图">
                    <img className="map-image" src="/assets/maps/paw-spa-shaanxi-north-road-1620.png" alt="泡泡爪 Paw Spa 门店位置地图，地址为上海市宜川路街道陕西北路1620号" />
                  </div>
                </aside>
                <form className="form" action="#" method="post" ref={bookingFormRef} onSubmit={handleBookingSubmit}>
                  <div className="form-row">
                    <label>
                      家长姓名
                      <input name="name" autoComplete="name" placeholder="例如：李女士" required />
                    </label>
                    <label>
                      联系电话
                      <input name="phone" autoComplete="tel" placeholder="手机号码" required />
                    </label>
                  </div>
                  <div className="form-row" style={{ marginTop: 14 }}>
                    <label>
                      宠物类型
                      <select name="pet" required>
                        <option value="">请选择</option>
                        <option>小型犬</option>
                        <option>中大型犬</option>
                        <option>猫咪</option>
                        <option>其他</option>
                      </select>
                    </label>
                    <label>
                      预约项目
                      <select name="service" required>
                        <option value="">请选择</option>
                        <option>犬猫精洗</option>
                        <option>造型修剪</option>
                        <option>皮毛护理</option>
                        <option>接送预约</option>
                      </select>
                    </label>
                  </div>
                  <div className="form-row" style={{ marginTop: 14 }}>
                    <label>
                      预约日期
                      <input type="date" name="date" required />
                    </label>
                    <label>
                      期望时段
                      <select name="time" required>
                        <option value="">请选择</option>
                        <option>上午</option>
                        <option>下午</option>
                        <option>晚上</option>
                      </select>
                    </label>
                  </div>
                  <label style={{ marginTop: 14 }}>
                    备注
                    <textarea name="note" placeholder="宠物体重、是否怕吹风、是否打结或需要接送"></textarea>
                  </label>
                  <button className="btn" type="submit" disabled={bookingSubmitted}>
                    {bookingSubmitted ? (
                      "已收到预约，稍后联系"
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        提交预约
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>
        </main>
      
        <footer>
          <div className="shell foot">
            <span><strong>泡泡爪 Paw Spa</strong> · 宠物洗护与造型</span>
            <span>一宠一消毒 · 预约优先 · 犬猫分时段</span>
          </div>
        </footer>
    </>
  );
}
