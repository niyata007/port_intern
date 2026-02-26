const contentData = {

wp: `
<section class="project">
      <div class="top-section">
        <div class="left" style="width: 69%;">
          <h1>WordPress</h1>
          <span class="tag">Front-end</span>
          <span class="tag">UX/UI</span>
          <h3>Website Development</h3>
          <div class="line"></div>
        </div>
        <div class="right" style="width: 31%;">
            <h4>เครื่องมือ</h4>
            <div class="tool-group">
                <span class="tol">Wordpress</span>
                <span class="tol">Elementor</span>
                <span class="tol">HTML + CSS (inline)</span>
            </div>
          </div>
      </div>
      

      <div class="detail-section">
        <div class="detail-left">
          <div id="AYW"><h4 class="active">รายละเอียด</h4></div>
          <p>
            พัฒนาและปรับแต่งเว็บไซต์ด้วย WordPress ตามความต้องการของลูกค้า
            จัดโครงสร้างหน้าเว็บ ออกแบบ layout ให้เหมาะกับกลุ่มเป้าหมาย
            และแก้ไขบั๊กที่เกิดขึ้นในระหว่างการใช้งานจริง
          </p>
        </div>

        <div class="detail-right">
          <div class="gallery-grid">
            <img src="../img/ayw/ประชุม.jpg" onclick="openLightbox(this.src)">
            <img src="../img/port/มีม.jpg" onclick="openLightbox(this.src)">
          </div>
        </div>
      </div>

        <div class="summary-card">
          <h4>AYW CORPORATION</h4><br>
            <div class="top-section">
              <span class="tagg">Theme</span><p style="margin-left:20px;margin-top:3px;">OPTECH</p>
            </div>
            <div class="top-section">
              <span class="tagg">Website</span><p style="margin-left:15px;margin-top:3px;">aywcorporation.com</p>
            </div>

          <h3>Quick Summary</h3>

          <ul class="summary-list">
              <li>ตรวจสอบคำผิดและแก้ไขให้ถูกต้อง</li>
              <li>ตรวจสอบการเชื่อมหน้า การทำงานของลิ้งค์ภายในเว็บ</li>
              <li>ประสานงานกับทีมกราฟิก</li>
              <li>ทำหน้าหมวดหมู่นำทางไปหน้าอื่น ๆ</li>
              <li>เข้าร่วมประชุมกับพี่เลี้ยง รับ Feedback จากลูกค้า</li>
          </ul>
        </div>

        <div class="photo-layout">
          <!-- รูป 2 รูปด้านบน -->
          <div class="top-row">
              <div class="smallb-img">
                  <img src="../img/ayw/aywhome.jpg"
                  onclick="openLightbox(this.src)"
                  style="object-position:center;">
              </div>

              <div class="small-img">
                  <img src="../img/ayw/ayw.jpg"
                  onclick="openLightbox(this.src)"
                  style="object-position:center;">
              </div>
          </div>

          <!-- กล่องลอย -->
          <div class="floating-box">
              <div class="music-card">
                  <div>
                      <strong>AYW CORPORATION</strong>
                      <p>aywcorporation.com</p>
                  </div>
                  <div class="play-btn">▶</div>
              </div>

              <div class="logo-img">
                  <img src="https://aywcorporation.com/wp-content/uploads/2024/08/AV-png.png">
              </div>
          </div>

          <!-- รูปใหญ่ล่าง -->
          <div class="big-preview">
              <img src="../img/ayw/aywสินค้า.png"
                  onclick="openLightbox(this.src)"
                  style="object-position: center 29%;">
          </div>
        </div>

        <br>
        <br>
        <div id="PORTFOLIO"></div>
        <br>
        <br>

        <div class="summary-card">
          <h4>NIYATA PORTFOLIO</h4><br>
            <div class="top-section">
              <span class="tagg">Theme</span><p style="margin-left:20px;margin-top:3px;">OPTECH</p>
            </div>
            <div class="top-section">
              <span class="tagg">Website</span><p style="margin-left:15px;margin-top:3px;">localhost/niyata/ > ยังไม่ deploy</p>
            </div>

          <h3>Quick Summary</h3>

          <ul class="summary-list">
              <li>ออกแบบ Personal Portfolio Website ด้วย Elementor + Obtech Theme</li>
              <li>วางโครงสร้างหน้าเว็บและออกแบบ UI/UX ด้วยตนเอง</li>
              <li>ตั้งค่า WordPress แบบ Open Source + phpMyAdmin + MySQL</li>
              <li>ส่งงานให้พี่เลี้ยงตรวจและนำ Feedback ไปปรับปรุง</li>
              <li>สอนงานและให้คำปรึกษาเพื่อนร่วมทีมเพิ่มเติม</li>
          </ul>
        </div>

        <div class="photo-layout">
          <!-- รูป 2 รูปด้านบน -->
          <div class="top-row">
              <div class="smallb-img">
                  <img src="../img/port/mpuniversity.png"
                  onclick="openLightbox(this.src)"
                  style="object-position:center 48.5%;">
              </div>

              <div class="small-img">
                  <img src="../img/port/home.png"
                  onclick="openLightbox(this.src)"
                  style="object-position:center 40%;">
              </div>
          </div>

          <!-- กล่องลอย -->
          <div class="floating-box">
              <div class="music-card">
                  <div>
                      <strong>PORTFOLIO</strong>
                      <p>localhost/niyata/</p>
                  </div>
                  <div class="play-btn">▶</div>
              </div>

              <div class="logo-img">
                  <img src="../img/port/logo.png">
              </div>
          </div>

          <!-- รูปใหญ่ล่าง -->
          <div class="big-preview">
              <img src="../img/port/mpme.png"
                  onclick="openLightbox(this.src)"
                  style="object-position: center 15%;">
          </div>
        </div>
        
        <br>
        <br>
        <div id="NEWS"></div>
        <br>
        <br>

        <div class="summary-card">
          <h4>SPORT NEWS</h4><br>
            <div class="top-section">
              <span class="tagg">Theme</span><p style="margin-left:20px;margin-top:3px;">BLOD NEWS</p>
            </div>
            <div class="top-section">
              <span class="tagg">Website</span><p style="margin-left:15px;margin-top:3px;">> ยังไม่ deploy</p>
            </div>

          <h3>Quick Summary</h3>

          <ul class="summary-list">
              <li>วิเคราะห์บรีฟลูกค้าและเว็บไซต์อ้างอิง เพื่อกำหนดโครงสร้างเว็บข่าวกีฬา (ไทย / ต่างประเทศ)</li>
              <li>คัดเลือก WordPress Theme ที่เหมาะสมกับดีไซน์และงบประมาณ</li>
              <li>ปรับแต่ง Layout และติดตั้ง Plugin ที่จำเป็นต่อการใช้งาน</li>
              <li>พัฒนาเว็บไซต์ในช่วงเริ่มต้น (Development Phase)</li>
              <li>จัดเตรียมการส่งต่องานและสอนงานผู้รับช่วงต่อ</li>
          </ul>
        </div>

        <div class="photo-layout">
          <!-- รูป 2 รูปด้านบน -->
          <div class="top-row">
              <div class="smallb-img">
                  <img src="../img/news/news-set.jpg"
                  onclick="openLightbox(this.src)"
                  style="object-position:center;">
              </div>

              <div class="small-img">
                  <img src="../img/news/news-cat.jpg"
                  onclick="openLightbox(this.src)"
                  style="object-position:center;">
              </div>
          </div>

          <!-- กล่องลอย -->
          <div class="floating-box">
              <div class="music-card">
                  <div>
                      <strong>SPORT NEWS</strong>
                      <p>ยังไม่ deploy</p>
                  </div>
                  <div class="play-btn">▶</div>
              </div>

              <div class="logo-img">
                  <img src="../img/news/news-logo.jpg">
              </div>
          </div>

          <!-- รูปใหญ่ล่าง -->
          <div class="big-preview">
              <img src="../img/news/news-th.jpg"
                  onclick="openLightbox(this.src)"
                  style="object-position:center;">
          </div>
        </div>
</section>`,

line: `
<section class="project">
      <div class="top-section">
        <div class="left" style="width: 69%;">
          <h1>LINE OA Case Study</h1>
          <span class="tag">Graphics</span>
          <span class="tag">Copy Editor</span>
          <h3>การทำงานเป็นทีม</h3>
          <div class="line"></div>
        </div>
        <div class="right" style="width: 31%;">
            <h4>เครื่องมือ</h4>
            <div class="tool-group">
                <span class="tol">LINE OA</span>
                <span class="tol">CANVA</span>
            </div>
          </div>
      </div>
      

      <div class="detail-section">
        <div class="detail-left">
          <h4 class="active">รายละเอียด</h4>
          <p>
            ออกแบบและทดลองพัฒนา LINE OA สำหรับระบบนัดหมายออนไลน์
            โดยเชื่อมต่อ Google Form เพื่อรับข้อมูลลูกค้าและส่งแจ้งเตือนเข้าแชตแอดมินอัตโนมัติ
            พร้อมออกแบบกราฟิกและโครงสร้างเมนูทั้งหมดให้เสมือนใช้งานจริง
          </p>
        </div>

        <div class="detail-right">
          <div class="gallery-grid">
            <img src="../img/line-oa/ใหม่.png" onclick="openLightbox(this.src)">
            <img src="../img/line-oa/richmenu.jpg" onclick="openLightbox(this.src)">
          </div>
        </div>
      </div>

        <div class="summary-card">
          <h4>Dental Clinic</h4><br>
            <div class="top-section">
              <span class="tagg">Detail</span><p style="margin-left:10px;margin-top:3px;">การทดลองพัฒนา LINE Official Account ตามบรีฟลูกค้า</p>
            </div>
            <div class="top-section">
              <span class="tagg">Role</span><p style="margin-left:20px;margin-top:3px;">LINE OA Designer</p>
            </div>

          <h3>Scope of Work</h3>

          <ul class="summary-list">
              <li>ออกแบบกราฟิก LINE OA (Rich Menu, การ์ดข้อความแจ้งเตือน, ภาพประชาสัมพันธ์บริการ)</li>
              <li>วางโครงสร้างเมนูและลำดับการใช้งาน</li>
              <li>จัดทำข้อมูลจำลองให้มีความสมจริง (คลินิกทันตกรรม)</li>
              <li>เขียนข้อความตอบกลับอัตโนมัติ (Auto Response) เพื่อจำลองการใช้งานจริง</li>
          </ul>
        </div>

          <!-- ขั้นตอน -->
          <div style="display:flex; justify-content:center; gap:20px; margin:40px 20px;">
            <!-- CARD -->
            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">เพิ่มเพื่อน LINE OA</div>
              <div class="card-img">
                            <img src="../img/line-oa/step1.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>

            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">พิมพ์ “นัดแพทย์”</div>
              <div class="card-img">
                            <img src="../img/line-oa/step2.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>

            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">กรอกข้อมูลนัดหมาย</div>
              <div class="card-img">
                            <img src="../img/line-oa/step3.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>
          </div>

          <div style="display:flex; justify-content:center; gap:20px; margin:40px 20px;">

            <!-- CARD -->
            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">บันทึกข้อมูล</div>
              <div class="card-img">
                            <img src="../img/line-oa/step5.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>

            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">แจ้งเตือนแอดมิน</div>
              <div class="card-img">
                            <img src="../img/line-oa/step6.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>

            <div style="width:300px; background:#4A1C25; border-radius:10px; padding:15px; text-align:left;box-shadow:0 5px 10px rgba(0,0,0,0.2);">
              <div style="font-size:25px; color:#fff; margin-bottom:10px;">ยืนยันข้อมูล</div>
              <div class="card-img">
                            <img src="../img/line-oa/step7.png"
                            onclick="openLightbox(this.src)"
                            style="object-position:center;">
              </div>
            </div>
          </div>

<!-- LIGHTBOX -->
<div id="lightbox" onclick="closeLightbox(event)"
     style="position:fixed; inset:0; background:rgba(0,0,0,0.9);
            display:none; justify-content:center; align-items:center; z-index:9999;">

  <img id="lightbox-img" style="max-width:90%; max-height:90%; border-radius:10px;">
</div>
          
        </div>
</section>`
};

function showContent(key){
    document.getElementById("content-area").innerHTML = contentData[key];

    document.querySelectorAll(".menu button").forEach(btn=>{
        btn.classList.remove("active-btn");
    });

    event.target.classList.add("active-btn");
}

function openLightbox(src){
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("lightbox-img").src = src;
}

function closeLightbox(){
    document.getElementById("lightbox").style.display = "none";
}

showContent('wp');