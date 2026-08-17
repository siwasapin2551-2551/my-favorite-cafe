import "./App.css";

function App() {
  return (
    <div className="website">

      {/* ================= HEADER ================= */}
      <header className="header">
        <div className="logo">
          <span>🌿</span>
          Mint River
        </div>

        <nav>
          <a href="#home">หน้าแรก</a>
          <a href="#about">เกี่ยวกับร้าน</a>
          <a href="#menu">เมนูแนะนำ</a>
          <a href="#contact">ติดต่อ</a>
        </nav>
      </header>


      {/* ================= HERO ================= */}
      <section id="home" className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="small-title">MINT RIVER & RESTAURANT</p>

          <h1>
            อร่อยริมแม่น้ำ
            <br />
            บรรยากาศดีที่สระบุรี
          </h1>

          <p>
            ร้านอาหารบรรยากาศสบาย ๆ ริมแม่น้ำป่าสัก
            <br />
            เหมาะสำหรับครอบครัว เพื่อน และคนพิเศษ
          </p>

          <a href="#menu" className="hero-button">
            ดูเมนูแนะนำ ↓
          </a>
        </div>

      </section>


      {/* ================= ABOUT ================= */}
      <section id="about" className="about section">

        <div className="section-title">
          <p>ABOUT US</p>
          <h2>รู้จักกับ Mint River</h2>
          <div className="line"></div>
        </div>

        <div className="about-content">

          <div className="about-image">
            <img
              src="/images/restaurant.jpg"
              alt="Mint River Restaurant"
            />
          </div>

          <div className="about-text">

            <span className="tag">SARABURI • THAILAND</span>

            <h2>
              ร้านอาหารริมแม่น้ำป่าสัก
            </h2>

            <p>
              Mint River & Restaurant เป็นร้านอาหารในจังหวัดสระบุรี
              ที่มีบรรยากาศริมแม่น้ำป่าสัก เหมาะสำหรับการมารับประทานอาหาร
              กับครอบครัว เพื่อน หรือคนพิเศษ
            </p>

            <p>
              ร้านมีพื้นที่กว้าง มีทั้งโซน Indoor และ Outdoor
              พร้อมบรรยากาศสบาย ๆ และมีดนตรีสดให้ฟัง
              เหมาะกับการพักผ่อนในช่วงเย็น
            </p>

            <div className="info-box">
              <div>
                <strong>📍 ที่ตั้ง</strong>
                <p>124 ถนนเทศบาล 5 ตำบลปากเพรียว อำเภอเมืองสระบุรี</p>
              </div>

              <div>
                <strong>🕐 เวลาเปิด</strong>
                <p>เปิดทุกวัน 10:30 - 22:00 น.</p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* ================= MENU ================= */}
      <section id="menu" className="menu section">

        <div className="section-title">
          <p>OUR SPECIAL MENU</p>
          <h2>เมนูแนะนำ</h2>
          <div className="line"></div>
        </div>

        <p className="menu-description">
          เมนูยอดนิยมที่มีข้อมูลแนะนำจากรีวิวของร้าน
        </p>

        <div className="menu-container">

          {/* MENU 1 */}
          <div className="menu-card">

            <div className="menu-image">
              <img
                src="/images/shrimp.jpg"
                alt="กุ้งเผา"
              />

              <span>POPULAR</span>
            </div>

            <div className="menu-info">
              <h3>กุ้งแม่น้ำเผา</h3>

              <p>
                กุ้งเผาตัวใหญ่ เนื้อแน่น
                เสิร์ฟพร้อมน้ำจิ้มซีฟู้ด
              </p>

              <div className="menu-bottom">
                <span>🍤 Seafood</span>
                <span>★ แนะนำ</span>
              </div>
            </div>

          </div>


          {/* MENU 2 */}
          <div className="menu-card">

            <div className="menu-image">
              <img
                src="/images/coconut.jpg"
                alt="ห่อหมกทะเลมะพร้าวอ่อน"
              />

              <span>SIGNATURE</span>
            </div>

            <div className="menu-info">
              <h3>ห่อหมกทะเลมะพร้าวอ่อน</h3>

              <p>
                ห่อหมกทะเลรสเข้มข้น
                เสิร์ฟในลูกมะพร้าวอ่อน
              </p>

              <div className="menu-bottom">
                <span>🥥 Thai Food</span>
                <span>★ Signature</span>
              </div>
            </div>

          </div>


          {/* MENU 3 */}
          <div className="menu-card">

            <div className="menu-image">
              <img
                src="/images/fish.jpg"
                alt="ปลากะพงทอดน้ำปลา"
              />

              <span>RECOMMENDED</span>
            </div>

            <div className="menu-info">
              <h3>ปลากะพงทอดน้ำปลา</h3>

              <p>
                ปลากะพงทอดกรอบ
                เมนูยอดนิยมของร้าน
              </p>

              <div className="menu-bottom">
                <span>🐟 Thai Food</span>
                <span>★ แนะนำ</span>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* ================= HIGHLIGHT ================= */}
      <section className="highlight">

        <div>
          <p>GOOD FOOD • GOOD VIEW • GOOD MOMENT</p>

          <h2>
            มื้ออาหารที่ดี
            <br />
            เริ่มต้นจากบรรยากาศดี ๆ
          </h2>

          <a href="#contact" className="outline-button">
            ติดต่อร้าน
          </a>
        </div>

      </section>


      {/* ================= CONTACT ================= */}
      <section id="contact" className="contact section">

        <div className="section-title">
          <p>CONTACT</p>
          <h2>ติดต่อเรา</h2>
          <div className="line"></div>
        </div>

        <div className="contact-container">

          <div className="contact-card">
            <div className="contact-icon">📍</div>

            <h3>ที่อยู่</h3>

            <p>
              124 ถนนเทศบาล 5
              <br />
              ตำบลปากเพรียว
              <br />
              อำเภอเมืองสระบุรี
              <br />
              จังหวัดสระบุรี 18000
            </p>
          </div>


          <div className="contact-card">
            <div className="contact-icon">🕐</div>

            <h3>เวลาเปิดบริการ</h3>

            <p>
              เปิดทุกวัน
              <br />
              10:30 - 22:00 น.
            </p>
          </div>


          <div className="contact-card">
            <div className="contact-icon">📞</div>

            <h3>โทรศัพท์</h3>

            <p>
              081-990-7705
              <br />
              <br />
              Mint River & Restaurant
            </p>
          </div>

        </div>


        <div className="facebook">
          <a
            href="https://www.facebook.com/MintriverRestaurant"
            target="_blank"
          >
            Facebook : Mint River & Restaurant ↗
          </a>
        </div>

      </section>


      {/* ================= FOOTER ================= */}
      <footer>

        <div className="footer-logo">
          🌿 Mint River & Restaurant
        </div>

        <p>
          ร้านอาหารริมแม่น้ำป่าสัก จังหวัดสระบุรี
        </p>

        <div className="footer-line"></div>

        <p className="copyright">
          © 2026 Mint River & Restaurant
        </p>

      </footer>

    </div>
  );
}

export default App;