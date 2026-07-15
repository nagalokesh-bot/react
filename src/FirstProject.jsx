import React from 'react'
import './FirstProject.css'
import logo from './assets/logo.png'
import icon01 from './assets/icon-01.png'
import icon02 from './assets/icon-02.png'
import icon03 from './assets/icon-03.png'
import icon04 from './assets/icon-04.png'
import pricing01 from './assets/pricing-01.jpg'
import pricing02 from './assets/pricing-02.jpg'
import pricing03 from './assets/pricing-03.jpg'
const FirstProject = () => {
  return (
        <div className="snapx">
      <header className="navbar navbar-expand-lg">
        <div className="container nav-container">
          <a href="#" className="logo">
            <img 
              src={logo}
              style={{ height: 'auto', width: 'auto' }} 
              alt="SnapX Logo" 
            />
          </a>
          <nav className="nav-links">						
            <div className="navbar-nav d-flex flex-row gap-3" style={{ backgroundColor: '#00BCFC', fontWeight: 500 }}>							
              <a className="nav-link text-white" href="#">HOME</a>							
              <div className="nav-item dropdown">							
                <a className="nav-link dropdown-toggle text-white" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false">
                  PHOTOS & VIDEOS
                </a>							
                <ul className="dropdown-menu">							
                  <li><a className="dropdown-item" href="#">Action</a></li>							
                  <li><a className="dropdown-item" href="#">Another action</a></li>							
                  <li><a className="dropdown-item" href="#">Something else here</a></li>							
                  <li><hr className="dropdown-divider" /></li>							
                  <li><a className="dropdown-item" href="#">Separated link</a></li>							
                </ul>							
              </div>														
              <a className="nav-link text-white" href="#">CATEGORIES</a>							
              <a className="nav-link text-white" href="#">USERS</a>
            </div>							
          </nav>
          <div className="navbar">							
            <button 
              className="btn rounded-2" 
              type="button" 
              style={{ backgroundColor: 'whitesmoke', border: '2px solid #00BCFC', color: '#00BCFC' }}
            >
              👤 Sign in/Up
            </button>							
          </div>		
        </div>
      </header>

        <section className="hero">
            <div className="container">
            <h1>Enter a world of <span>Photos</span> & Amazing <span>Awards</span></h1>
            <p>
                SnapX Photography is a Professional Website template with 5 different HTML Pages for maximum customizations. 
                It is free for commercial usage. This Bootstrap v5.1.3 CSS layout is provided by TemplateMo Free CSS.
            </p>
            <a href="#" className="btn-outline-white">Explore SnapX Contest</a> 
            <a style={{ paddingLeft: '4vh', color: 'white', textDecoration: 'none', cursor: 'pointer' }}>
                ▶ Watch Our Videos Now
            </a>
            </div>
        </section>

      <section className="featured">
        <div className="container grid-3">
          <div className="card">
            <img src="https://img.magnific.com/free-photo/woman-hand-holding-camera-standing-top-rock-nature-travel-concept_335224-887.jpg" />
          </div>
          <div className="card text-card">
            <h3><span>Walk In The Nature ★★★(4.5)</span></h3>
            <p><strong>Contest Winner:</strong> Thomas Eddy</p>
            <p><strong>Contest Author:</strong> Anthony soft</p>
            <p><strong>Awards:</strong> $8,400 + Camera(DSR)</p>
          </div>
          <div className="card">
            <img src="https://www.fabhotels.com/blog/wp-content/uploads/2022/08/600X400-WPD-min.jpg" />
          </div>
        </div>
    </section>
    <section className="py-5">
        <div className="cat-header container">
          <div>
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', paddingLeft: '3vh' }}>OUR CATEGORIES</span>
            <h2 style={{ fontWeight: 700, paddingLeft: '2vh' }}>Check Out <span>Popular</span> Content <span>Categories</span></h2>
          </div>
          <a href="#" className="btn btn-blue text-white">Discover All Categories</a>
        </div>

        <div className="container grid-4 mt-5">
          <div className="card">
            <div className="text-card d-flex">
              <img src={icon01} style={{ height: '60px', width: '60px' }} alt="Icon 1" />
              <div style={{ paddingLeft: '3vh' }}>
                <h6>Natural Pic Contest</h6>
                <p style={{ fontSize: 'small' }}>126 Available Contests</p>
              </div>
            </div>
            <img src="https://hips.hearstapps.com/hmg-prod/images/the-world-s-most-beautiful-lakes-lake-louise-2jpg-66d82e01afa1d.jpg?crop=0.668xw:1.00xh;0.159xw,0&resize=1200:*" style={{ padding: '2vh', borderRadius: '25px' }} alt="Category 1" />
            <div className="text-card">
              <h5 style={{ border: '1px solid black', width: 'fit-content', marginLeft: '1vh', borderRadius: '5px', fontSize: '16px', padding: '1vh' }}>
                Browse Nature Pic Contest
              </h5>
            </div>
            </div>

          <div className="card">
            <div className="text-card d-flex">
              <img src={icon02} style={{ height: 'auto', width: '50px' }} alt="Icon 2" />
              <div style={{ paddingLeft: '3vh' }}>
                <h6>Random Pic Contest</h6>
                <p style={{fontSize:'small'}}>116 Available Contests</p>
              </div>
            </div>
            <img src="https://plus.unsplash.com/premium_photo-1661963661518-5d1e2f4d8b81?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8Zm9yZXN0JTIwYW5pbWFsfGVufDB8fDB8fHww" style={{ padding: '2vh', borderRadius: '25px' }} alt="Category 2" />
            <div className="text-card">
              <h5 style={{ border: '1px solid black', width: 'fit-content', marginLeft: '1vh', borderRadius: '5px', fontSize: '16px', padding: '1vh' }}>
                Browse Nature Pic Contest
              </h5>
            </div>
          </div>

    
          <div className="card">
            <div className="text-card d-flex">
              <img src={icon03} style={{ height: 'auto', width: 'auto' }} alt="Icon 3" />
              <div style={{ paddingLeft: '3vh' }}>
                <h6>Portrait Pic Contest</h6>
                <p style={{fontSize:'small'}}>164 Available Contests</p>
              </div>
            </div>
            <img src="https://121clicks.com/wp-content/uploads/2024/02/nature-photography-contest-winners-16.jpg" style={{ padding: '2vh', borderRadius: '25px' }} alt="Category 3" />
            <div className="text-card">
              <h5 style={{ border: '1px solid black', width: 'fit-content', marginLeft: '1vh', borderRadius: '5px', fontSize: '16px', padding: '1vh' }}>
                Browse Nature Pic Contest
              </h5>
            </div>
          </div>

            
          <div className="card">
            <div className="text-card d-flex">
              <img src={icon04} style={{ height: '40px', width: '60px' }} alt="Icon 4" />
              <div style={{ paddingLeft: '2vh' }}>
                <h6>Space Pic Contest</h6>
                <p style={{fontSize:'small'}}>135 Availlable Contests</p>
              </div>
            </div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIx3c7CEqDpcYrGfEK2QAsFpvDB6Q9dQx-RxghIn87IZDA08bcuKkXVPx-&s=10" style={{ padding: '3vh', borderRadius: '25px' }} alt="Category 4" />
            <div className="text-card">
              <h5 style={{ border: '1px solid black', width: 'fit-content', marginLeft: '1vh', borderRadius: '5px', fontSize: '16px', padding: '1vh' }}>
                Browse Nature Pic Contest
              </h5>
            </div>
          </div>
      </div>

    </section>

    <section className="closed-section py-5">
        <div className="cat-header d-flex justify-content-center">
          <div className="text-center">
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', display: 'block' }}>Closed Photography Contests</span>
            <h2 style={{ fontWeight: 700 }} className="mt-2"><span>Previous Contests</span> With Handpicked <span>Winners</span></h2>
          </div>
        </div>
        
        <div className="container grid-3 justify-content-center mt-5">
          <div className="card h-fit">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMDwti0TwQCFi3AomnpJQ6aTuhBzSsQeXIq1Op46mbBvBqLkntRLGZF3uY&s=10" alt="Closed 2" />
            <div className="text-card d-flex justify-content-between"> 
              <div><h5 className="m-0 p-0">96 Participants</h5><p className="m-0">Number Of Artists</p></div>
              <div><h5 className="m-0 p-0">410 Pictures</h5><p className="m-0">Submitted Pics</p></div>
            </div>
          </div>

          <div className="card h-fit">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGerVX4Q1TpJ6gajMaHBwd00E-wBnSCDTa-NfaGmnC6Ug58L7IO55cOfPU&s=10" alt="Waiting 4" />
            <div className="text-card d-flex justify-content-between"> 
              <div><h4 className="m-0 p-0">74 Participants</h4><p className="m-0">Number Of Artists</p></div>
              <div><h4 className="m-0 p-0">284 Pictures</h4><p className="m-0">Submitted Pics</p></div>
            </div>
          </div>

          <div className="card h-fit">
            <img src="https://media.istockphoto.com/id/2166651330/photo/grand-teton-mountains-from-oxbow-bend-on-the-snake-river-at-sunrise-grand-teton-national-park.jpg?s=612x612&w=0&k=20&c=NmPOaN3nhEfowD1xOdV_z2X5CdsjBTPwSncbvji1saw=" alt="Featured 4" />
            <div className="text-card d-flex justify-content-between"> 
              <div><h4 className="m-0 p-0">88 Participants</h4><p className="m-0">Number Of Artists</p></div>
              <div><h4 className="m-0 p-0">320 Pictures</h4><p className="m-0">Submitted Pics</p></div>
            </div>
          </div>
        </div>
        
        <div className="text-center mt-4">
          <button style={{ borderRadius: '5px', padding: '1vh 2vh', backgroundColor: 'white', color: '#00b4d8', borderColor: '#00BCFC' }}>
            Browse Open Contests
          </button>
        </div>
    </section>
    {/* PRICING SECTION */}
      <section className="py-5">
        <div className="cat-header d-flex justify-content-center">
          <div className="text-center">
            <span style={{ fontSize: '0.8rem', fontWeight: 'bold', display: 'block' }}>OUR PRICING</span>
            <h2 style={{ fontWeight: 700 }} className="mt-2">Photography <span>Contest Plans</span> And Price <span>Awards</span></h2>
          </div>
        </div>
        
        <div className="container grid-3 mt-5">

          <div className="card text-center h-fit pb-4">
            <img src={pricing01} style={{ padding: '5vh' }} alt="Pricing 1" />
            <b className="d-block mb-2">Basic Plan</b>
            <hr className="mx-3" />
            <div className="text-card text-center"> 
              <span className="d-block">Lorem Ipsum Dolores Sonte</span>
              <span className="d-block">Matrios Venga Heptuos</span>
              <span className="d-block">Songe Lorem Ipsum Dol</span>
              <strike className="d-block text-muted">Denim Grsche nop</strike>
              <strike className="d-block text-muted">Digital Photography Awards</strike>
              <h4 className="mt-3"><span><b>$25 USD</b></span></h4>
              <button className="btn-plan">Choose This Plan</button>
            </div>
          </div>

          
          <div className="card text-center h-fit pb-4">
            <img src={pricing02} style={{ padding: '5vh' }} alt="Pricing 2" />
            <b className="d-block mb-2">Standard Plan</b>
            <hr className="mx-3" />
            <div className="text-card text-center"> 
              <span className="d-block">Lorem Ipsum Dolores Sonte</span>
              <span className="d-block">Matrios Venga Heptuos</span>
              <span className="d-block">Songe Lorem Ipsum Dol</span>
              <span className="d-block">Denim Grsche nop</span>
              <strike className="d-block text-muted">Digital Photography Awards</strike>
              <h4 className="mt-3"><span><b>$45 USD</b></span></h4>
              <button className="btn-plan">Choose This Plan</button>
            </div>
          </div>

        
          <div className="card text-center h-fit pb-4">
            <img src={pricing03} style={{ padding: '5vh' }} alt="Pricing 3" />
            <b className="d-block mb-2">Advanced Plan</b>
            <hr className="mx-3" />
            <div className="text-card text-center"> 
              <span className="d-block">Lorem Ipsum Dolores Sonte</span>
              <span className="d-block">Matrios Venga Heptuos</span>
              <span className="d-block">Songe Lorem Ipsum Dol</span>
              <span className="d-block">Denim Grsche nop</span>
              <span className="d-block">Digital Photography Awards</span>
              <h4 className="mt-3"><span><b>$85 USD</b></span></h4>
              <button className="btn-plan">Choose This Plan</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="snapx-footer">
        Copyright© 2022 <b className="mx-1">SnapX,</b> Photo Contest Co,Ltd. All rights reserved. Design <b className="mx-1">TemplateMo</b>
      </footer>

</div>
  )
}

export default FirstProject