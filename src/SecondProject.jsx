import React from 'react'
import './SecondProject.css'
import Navbar from './components/Navbar'
import screen1 from './assets/screen1.jpg'
import screen2 from './assets/screen2.jpg'
import screen3 from './assets/screen3.jpg'
import screen4 from './assets/screen4.jpg'
import screen5 from './assets/screen5.jpg'

const SecondProject = () => {
  return (
    <div>
        <Navbar />
        <section className="hero-section py-5 d-flex align-items-center">
            <div className="container p-lg-5">
                <div className="row align-items-center g-5">
      
                    <div className="col-lg-6">
                        <span className="badge rounded-pill bg-light text-success border mb-3 px-3 py-2">
                            <i className="bi bi-plus-circle-fill"></i> Rated #1 Productivity SaaS of 2024
                        </span>
                        <h1 className="display-4">
                            <b className='fw-bold'>Your workflow, </b><br /><span><b>f</b>inally clear.</span>
                        </h1>
        
                        <p className="lead text-muted">
                            Clearwave unifies your team's projects, data, and communication into one calm, focused surface. Less noise, more done.
                        </p>
                
                        <div className="d-flex gap-3 align-items-center mb-5">
                            <a href="#" className="btn btn-lg rounded-pill px-4" style={{backgroundColor:'#1A7A6E', color:'white'}}>Start Free – No Card &rarr;</a>
                            <a href="#" className="btn btn-link text-decoration-none text-dark fw-semibold" style={{ border: '1px solid #dee2e6', borderRadius: '50px', padding: '0.5rem 1.5rem' }}>
                                &#9654; See it in action
                            </a>
                        </div>
        
                        <div className="d-flex gap-4 text-muted small"> 
                            <div><i className="bi bi-shield-check"></i> SOC 2 Certified</div>
                            <div>⚡ 99.9% Uptime SLA</div>
                            <div>👥 50K+ Teams</div>
                        </div>
                    </div>
                    
                    <div className="col-lg-6">
                        <div className="position-relative p-lg-5">
                
                            <div className="position-absolute bg-teal text-white p-2 px-3 rounded-3 shadow-sm badge-top-offset" style={{marginRight:'-60px'}}>
                                <div className="fw-bold fs-5 leading-none">&uarr; 34%</div>
                                <div className="opacity-75 text-nowrap" style={{ fontSize: '10px' }}>Output this week</div>
                            </div>

                            <div className="card border-0 rounded-4 shadow-sm p-4 bg-white widget-card">
                    
                                <section className="d-flex gap-1 mb-4" >
                                    <span className="dot rounded-circle bg-danger"></span>
                                    <span className="dot rounded-circle bg-warning"></span>
                                    <span className="dot rounded-circle bg-success"></span>
                                </section>
                    
                                <h3 className="fs-6 fw-semibold mb-4 text-dark-emphasis">Team Performance</h3>
                    
                                <div className="d-flex align-items-end justify-content-between mb-4 graph-frame">
                                    <div className="graph-bar bg-light" style={{ height: '35%' }}></div>
                                    <div className="graph-bar bg-light" style={{ height: '48%' }}></div>
                                    <div className="graph-bar bg-light" style={{ height: '38%' }}></div>
                                    <div className="graph-bar bg-teal" style={{ height: '70%' }}></div>
                                    <div className="graph-bar bg-light" style={{ height: '55%' }}></div>
                                    <div className="graph-bar bg-teal" style={{ height: '82%' }}></div>
                                    <div className="graph-bar bg-light" style={{ height: '62%' }}></div>
                                    <div className="graph-bar bg-teal" style={{ height: '85%' }}></div>
                                </div>
                    
                                <div className="row g-2">
                                    <div className="col-4">
                                        <div className="p-3 rounded-3 stat-box">
                                            <div className="fw-bold fs-5 text-dark">94%</div>
                                            <div className="text-muted" style={{ fontSize: '11px' }}>Task Rate</div>
                                            <div className="fw-semibold text-success mt-1" style={{ fontSize: '10px' }}>+12%</div>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="p-3 rounded-3 stat-box">
                                            <div className="fw-bold fs-5 text-dark">2.4k</div>
                                            <div className="text-muted" style={{ fontSize: '11px' }}>Active Users</div>
                                            <div className="fw-semibold text-success mt-1" style={{ fontSize: '10px' }}>+8%</div>
                                        </div>
                                    </div>
                                    <div className="col-4">
                                        <div className="p-3 rounded-3 stat-box">
                                            <div className="fw-bold fs-5 text-dark">18h</div>
                                            <div className="text-muted" style={{ fontSize: '11px' }}>Saved / week</div>
                                            <div className="fw-semibold text-success mt-1" style={{ fontSize: '10px' }}>+24%</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        
                            <div className="position-absolute bg-white p-2 px-3 rounded-3 shadow-sm border border-light d-flex align-items-center gap-2 badge-bottom-offset">
                                <div className="bg-teal text-white rounded-2 d-flex align-items-center justify-content-center flex-shrink-0" style={{ width: '26px', height: '26px', fontSize: '12px' }}>✦</div>
                                <div>
                                    <h4 className="m-0 fw-semibold text-dark" style={{ fontSize: '11px' }}>New integration</h4>
                                    <p className="m-0 text-muted text-nowrap" style={{ fontSize: '10px' }}>Slack connected · just now</p>
                                </div>
                            </div>
                        </div>
                    </div> 
                    
                </div>
            </div>     
        </section>
        <br />
        <footer className="logo-cloud-section" style={{ color:'#93ACA8'}}>
            <div className="container">
                <div className="logo-cloud-title d-flex justify-content-center mb-4">Trusted by forward-thinking teams at</div>
                <div className="row row-cols-2 row-cols-md-3 row-cols-lg-6 g-4 align-items-center justify-content-center">
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-grid-1x2-fill"></i> Nexaflow</div>
                    </div>
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-compass-fill"></i> Meridian</div>
                    </div>
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-triangle-fill"></i> Vanta Labs</div>
                    </div>
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-square-fill"></i> Pulsar HQ</div>
                    </div>
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-file-person"></i> Arclight</div>
                    </div>
                    <div className="col">
                        <div className="logo-item"><i className="bi bi-briefcase-fill"></i> Korova Co.</div>
                    </div>
                </div>
            </div>
        </footer>
        
        <div style={{ height: 'fit-content', width:'100%', backgroundColor: '#F3F9F9', marginTop: '5vh', fontFamily: 'play' }}>
            <section className="py-5 overflow-hidden">
                <div className="container text-center">
                    <div className="d-flex justify-content-center mb-3">
                        <span className="badge badge-accent px-3 py-2 text-uppercase rounded-pill">
                            • Mobile App
                        </span>
                    </div>

                    <h1 className="display-4 main-heading mb-0">Your workspace,</h1>
                    <h1 className="display-4 italic-heading mb-3"><b>in your pocket</b></h1>
                    
                    <div className="row justify-content-center mb-4">
                        <div className="col-md-6">
                            <p className="text-muted small">
                                The Clearwave mobile app brings every dashboard, task, and notification to you — beautifully adapted for any screen.
                            </p>
                        </div>
                    </div>
                    <div className="dots"><i className="bi bi-caret-left"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-caret-right"></i></div> 
                
                    <div className="row align-items-end justify-content-center g-2 phone-display-container">
                    
                        <div className="col d-none d-lg-block side-phone-outer">
                            <img src={screen1} alt="App Screen" className="mockup-img"/>
                        </div>
            
                        <div className="col col-sm-4 col-md-3 col-lg side-phone-inner">
                            <img src={screen2} alt="App Screen" className="mockup-img"/>
                        </div>
            
                        <div className="col col-sm-4 col-md-4 col-lg center-phone">
                            <img src={screen3} alt="App Screen" className="mockup-img"/>
                        </div>
            
                        <div className="col col-sm-4 col-md-3 col-lg side-phone-inner">
                            <img src={screen4} alt="App Screen" className="mockup-img"/>
                        </div>
            
                        <div className="col d-none d-lg-block side-phone-outer">
                            <img src={screen5} alt="App Screen" className="mockup-img"/>
                        </div>
                    </div>
                    <br />
                    <div className="dots"><i className="bi bi-caret-left"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-circle-fill"></i> <i className="bi bi-caret-right"></i></div> 
                </div>
            </section>
        </div>

        <div className="bda" style={{height:'fit-content', width:'100%', backgroundColor:'#E7F2F1', fontFamily:'play'}}>
            <section className=" ">
                <div className=" text-center">
                    <div className="d-flex justify-content-center mb-3">
                        <span className="badge px-3 py-2 text-uppercase rounded-pill" style={{marginTop:'7vh', backgroundColor:'#D8E9E7', color:'#247E74'}}>• PLATFORM FEATURE</span>
                    </div>

                    <h1 className="display-4 main-heading mb-0">Built for<b className="display-4 italic-heading mb-3 fw-bold"><span>clarity</span> </b></h1>
                    <h1 className="display-4 main-heading mb-0 ">at every scale</h1>

                    <div className="row justify-content-center ">
                        <div className="col-md-6">
                            <p className="text-muted small">
                                Every feature is designed to reduce friction and surface what<br />matters. No bloat, no configuration maze..
                            </p>
                        </div>
                    </div>
                </div>

                <div className="row align-items-center ">
                    <div className="d-flex">
                        <div id="bdb" style={{marginLeft:'16vh', marginTop:'25vh'}}>
                            <p style={{margin:'0%', fontSize:'small', color: '#1A7A6E', marginLeft:'0vh'}}>01- UNIFIED DASHBOARD</p>
                            <h3 className="fw-bold font-family-san-serif mb-3" style={{marginLeft:'0vh'}}>Every metric, one calm surface</h3>
                            <p style={{margin:'0%', marginTop:'1%', marginRight:'2%', fontSize:'medium', color:'#6A8682'}}>Pull data from any source into a single, composable view Share live</p>
                            <p style={{margin:'0%', marginTop:'0.5%', fontSize:'medium', color:'#6A8682'}}>dashboards with stakeholders - no exports, no screenshots.</p>
                            <p style={{margin:'0%', marginTop:'2%', marginRight:'17.5vh', fontSize:'medium', color:'#89A19E'}}>☑ Drag-and-drop widget builder</p>
                            <p style={{margin:'0%', marginTop:'0.5%', marginRight:'10.5vh', fontSize:'medium', color:'#89A19E'}}>☑ Real-time data sync across all sources</p>
                            <p style={{margin:'0%', marginTop:'0.5%', fontSize:'medium', color:'#89A19E', marginRight:'4vh'}}>☑ Role-based sharing with granular permissions</p>
                        </div>

                        <div style={{ width: '105vh', paddingLeft:"25vh", paddingTop:'4vh' }}>
                            <div className="bg-white rounded-5 shadow-sm p-2 p-lg-5 border border-light-subtle">
        
                                <div className="row g-3 mb-4">
                                    <div className="col-6">
                                        <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                            <small className="text-muted d-block mb-1" style={{ fontSize: '0.75rem' }}>
                                                Monthly Revenue
                                            </small>
                                            <span className="fs-4 fw-bold text-dark">$84.2k</span>
                                            <div className="indicator-line bg-success rounded mt-2"></div>
                                        </div>
                                    </div>
          
                                    <div className="col-6">
                                        <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                            <small className="text-muted d-block mb-1" style={{ fontSize: '0.75rem' }}>
                                                Active Users
                                            </small>
                                            <span className="fs-4 fw-bold text-dark">12,481</span>
                                            <div className="indicator-line bg-secondary-subtle rounded mt-2"></div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                    <small className="text-muted d-block mb-3 fw-bold" style={{ fontSize: '0.75rem' }}>
                                        Recent Activity
                                    </small>
          
                                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                        <span className="small text-dark">Q3 Report synced</span>
                                        <span className="badge bg-badge-done px-2 py-1 rounded">Done</span>
                                    </div>
          
                                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                        <span className="small text-dark">Team review pending</span>
                                        <span className="badge bg-badge-active px-2 py-1 rounded">Active</span>
                                    </div>
          
                                    <div className="d-flex justify-content-between align-items-center pt-2">
                                        <span className="small text-dark">Analytics export</span>
                                        <span className="badge bg-badge-queued px-2 py-1 rounded">Queued</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="row align-items-center pt-5 " style={{paddingLeft:'0px'}}>
                    <div className="col-md-2 col-lg-5 order-2 order-md-1" style={{paddingLeft:'15vh'}}>
                        <div className="bg-white rounded-5 shadow-sm p-4 p-lg-5 border border-light-subtle">
                            <div className="bg-light p-3 rounded-4 border border-light-subtle mb-4">
                                <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                    <span className="small text-dark font-monospace">Weekly digest → #Slack</span>
                                    <span className="badge bg-badge-active px-2 py-1 rounded">Running</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                    <span className="small text-dark font-monospace">Lead scored → Notify sales</span>
                                    <span className="badge bg-badge-active px-2 py-1 rounded">Running</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                    <span className="small text-dark font-monospace">Invoice due → Alert CFO</span>
                                    <span className="badge bg-badge-active px-2 py-1 rounded">Active</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-center pt-2">
                                    <span className="small text-dark font-monospace">Report sync → Drive</span>
                                    <span className="badge bg-badge-paused px-2 py-1 rounded">Paused</span>
                                </div>
                            </div>
                            <div className="row g-3">
                                <div className="col-7">
                                    <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                        <small className="text-muted d-block mb-1" style={{fontSize:'0.75rem'}}>Hours Saved This Month</small>
                                        <span className="fs-4 fw-bold text-dark">148h</span>
                                        <div className="indicator-line bg-success rounded mt-2"></div>
                                    </div>
                                </div>
                                <div className="col-5">
                                    <div className="bg-light p-3 rounded-4 border border-light-subtle h-100 d-flex flex-column justify-content-center">
                                        <small className="text-muted d-block mb-1" style={{fontSize:'0.75rem'}}>Flows</small>
                                        <span className="fs-4 fw-bold text-dark">24</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="col-md-6 col-lg-5 offset-lg-1 order-1 order-md-2 mb-md-0" style={{paddingLeft:'1vh'}}>
                        <h2 className="fw-bold text-dark display-6 mb-3" >Routines that run <i style={{fontWeight:'200'}}>themselves</i></h2>
                        <p className="text-secondary" style={{ marginBottom:'0%'}}>Build automation flows with natural language.Clearwave</p>
                        <p className="text-secondary" style={{marginLeft:'0vh', marginTop:'0%', marginBottom:'0%'}}>understands your intent and suggests the next step — no flowchart diagrams needed.</p>
                        <ul className="list-unstyled text-secondary">
                            <li className="mb-2" style={{paddingRight:'15vh'}}>☑ Natural language automation builder</li>
                            <li className="mb-2" style={{paddingRight:'19.2vh'}}>☑ 500+ pre-built trigger templates</li>
                            <li className="mb-2" style={{paddingRight:'20vh'}}>☑ Full audit trail for every action</li>
                        </ul>
                    </div>
                </div>

                <div>
                    <div className="d-flex">
                        <div id="bdb" style={{width:'34pc', marginTop:'25vh', marginLeft:'20vh'}}>
                            <p style={{margin:'0%', fontSize:'small', color:'#1A7A6E'}}>03 -TЕAM COLLABORATION</p>
                            <h3 className="fw-bold font-family-san-serif">Comments, context</h3>
                            <h3 className="fw-bold font-family-san-serif mb-3">and <i>clarity</i></h3>
                            <p style={{margin:'0%', marginTop:'1%', marginRight:'2%', fontSize:'medium', color:'#6A8682'}}>Annotate anything, assign tasks inline, and resolve conversation</p>
                            <p style={{margin:'0%', marginTop:'0.5%', fontSize:'medium', color:'#6A8682'}}>without switching tabs. The work and the discussion stay together.</p>
                            <p style={{margin:'0%', marginTop:'2%', fontSize:'medium', color:'#89A19E'}}>☑ Inline comments on any data point</p>
                            <p style={{margin:'0%', marginTop:'0.5%', fontSize:'medium', color:'#89A19E'}}>☑ Threaded task assignments</p>
                            <p style={{margin:'0%', marginTop:'0.5%', fontSize:'medium', color:'#89A19E'}}>☑ Real-time presence and live cursors</p>
                        </div>

                        <div style={{width:'90vh', paddingLeft:'5vh', paddingTop:'10vh'}}>
                            <div className="bg-white rounded-5 shadow-sm p-4 p-lg-5 border border-light-subtle">
                                <div className="row g-3 mb-4">
                                    <div className="col-6">
                                        <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                            <small className="text-muted d-block mb-1" style={{fontSize:'0.5rem'}}>Online Now</small>
                                            <span className="fs-4 fw-bold text-dark"><i className="bi bi-c-circle-fill"></i><i className="bi bi-r-circle-fill"></i><i className="bi bi-p-circle-fill"></i><i className="bi bi-h-circle-fill"></i><i className="bi bi-plus-circle-fill"></i></span>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                            <small className="text-muted d-block mb-1" style={{fontSize:'0.75rem'}}>Open Task</small>
                                            <span className="fs-4 fw-bold text-dark">37</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-light p-3 rounded-4 border border-light-subtle">
                                    <small className="text-muted d-block mb-3 fw-bold" style={{fontSize:'0.75rem'}}>Recent Comments</small>
                                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                        <span className="small text-dark">Alex → Q3 chart updated</span>
                                        <span className="badge bg-badge-done px-2 py-1 rounded">Resolved</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center py-2 border-bottom border-light-subtle">
                                        <span className="small text-dark">Kim → Review needed</span>
                                        <span className="badge bg-badge-active px-2 py-1 rounded">Open</span>
                                    </div>
                                    <div className="d-flex justify-content-between align-items-center pt-2">
                                        <span className="small text-dark">Maya → Approved & shipped</span>
                                        <span className="badge bg-badge-queued px-2 py-1 rounded">Done</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>        
                    <div className="row text-start align-items-start" style={{padding:'15vh 0vh 10vh 22vh'}}>
                        <div className="col-6 col-lg-3 mb-4 mb-lg-0 border-r border-dark-subtle">
                            <hr className="custom-line" />
                            <h2 className="fw-bold display-5 text-success-emphasis m-0">17k<span className="fs-4 align-top fw-semibold">+</span></h2>
                            <div className="fw-bold text-success-emphasis mt-2 mb-1" style={{fontSize:'0.9rem'}}>Teams Worldwide</div>
                            <small className="text-muted d-block" style={{fontSize:'0.8rem'}}>Across 80+ countries</small>
                        </div>
                            
                        <div className="col-6 col-lg-3 mb-4 mb-lg-0 border-r border-dark-subtleps">
                            <hr className="custom-line" />
                            <h2 className="fw-bold display-5 text-success-emphasis m-0">11%</h2>
                            <div className="fw-bold text-success-emphasis mt-2 mb-1" style={{fontSize:'0.9rem'}}>Avg. Productivity Gain</div>
                            <small className="text-muted d-block" style={{fontSize:'0.8rem'}}>Measured in first 30 days</small>
                        </div>            

                        <div className="col-6 col-lg-3 mb-0 border-r border-dark-subtle ps-4">
                            <hr className="custom-line" />
                            <h2 className="fw-bold display-5 text-success-emphasis m-0">34.3%</h2>
                            <div className="fw-bold text-success-emphasis mt-2 mb-1" style={{fontSize:'0.9rem'}}>Uptime SLA</div>
                            <small className="text-muted d-block" style={{fontSize:'0.8rem'}}>Guaranteed and monitored</small>
                        </div>

                        <div className="col-6 col-lg-3 mb-0 border-start border-light-subtle ps-4">
                            <hr className="custom-line" />
                            <h2 className="fw-bold display-5 text-success-emphasis m-0">6h</h2>
                            <div className="fw-bold text-success-emphasis mt-2 mb-1" style={{fontSize:'0.9rem'}}>Saved Per Team Weekly</div>
                            <small className="text-muted d-block" style={{fontSize:'0.8rem'}}>On average across all plans</small>
                        </div>
                    </div>
                </div>
            </section>
        </div>

        <div style={{ height:'fit-content', backgroundColor:'#F3F8F9', fontFamily:'play', paddingBottom:'15vh'}} >
            <div id="mobileapp" style={{marginLeft:'80vh'}} >
                <button id="ma">● pricing</button>
                <br />
                <h1 style={{fontFamily:'playfair', fontSize:'2.5pc'}}>Simple,<i style={{color:'#288075'}}>transparent</i> pricing</h1>
                <p style={{fontSize:'medium', paddingLeft:'8vh'}}>No hidden fees. No surprise overages. Cancel anytime.</p>
                <p style={{fontSize:'small', marginLeft:'15vh', marginTop:'5vh'}}><b style={{color:'#288075'}}>Monthly</b> <button style={{borderRadius:'50px', padding:'0px 40px 0px 0px', fontSize:'small', marginLeft:'1pc', marginRight:'1pc', backgroundColor:'#1A7A6E'}}>⚪</button><b style={{color:'#4B6A67', marginRight:'1pc'}}>Annual</b><button style={{borderRadius:'20px', padding:'4px 10px 4px 10px', color:'#288075', fontSize:'small'}}>save35%</button></p>
                <br />
                <br />
            </div>
            <div id="field">
                <form>
                    <fieldset style={{ borderRadius: '20px', marginTop: '8vh', backgroundColor: '#FFFFFF', color: '#9EB3B0', padding:'2vh', paddingBottom:'4vh' }}>
                        <legend></legend>
                        <p>STARTER<br /></p>
                        <b style={{ fontSize: 'xx-large', color: 'black', fontFamily: 'Franklin Gothic Medium' }}>
                            <b style={{ fontSize: 'small' }}>$</b>20<b style={{ fontSize: 'small' }}>/mo</b>
                        </b>
                        <br /><br />
                        <p>For individuals and small teams getting<br />started with structured workflows.</p>
                        <hr />
                        <p style={{fontSize:'small'}}>
                            ☑ Up to 5 team members<br />
                            ☑ 10 active dashboards<br />
                            ☑ Basic automations (50/mo)<br />
                            ☑ 7-day data history<br />
                            ☑ Email support
                        </p>
                        <br />
                        <button style={{ padding: '0px 30px', borderRadius: '20px', backgroundColor: 'white', color: '#9EB3B0', marginLeft:'5vh' }}>Start Free Trial</button>
                        
                    </fieldset>
                </form>

                <form style={{ padding: '0pc 10vh' }}>
                    <fieldset style={{ borderRadius: '20px', marginTop: '7vh', backgroundColor: 'black', color: 'white', padding:'2vh' }}>
                        <legend style={{ border: '1px solid black', width: 'fit-content', backgroundColor: '#2A8378', borderRadius: '50px', marginLeft: '50px', marginTop: '-25px', fontSize: 'larger', padding: '0px 7px' }}>Most Popular</legend>
                        
                        <p>PROFESSIONAL</p>
                        
                        <b style={{ fontSize: 'xx-large', color: 'white', fontFamily: 'Franklin Gothic Medium' }}>
                            <b style={{ fontSize: 'small' }}>$</b>60<b style={{ fontSize: 'small' }}>/mo</b>
                        </b>
                        <br /><br />
                        <p>For growing teams that need powerful<br />automation and advanced reporting.</p>
                        
                        <p style={{fontSize:'small'}}>
                            ☑ Up to 25 team members<br />
                            ☑ Unlimited dashboards<br />
                            ☑ Advanced automations (unlimited)<br />
                            ☑ 90-day data history<br />
                            ☑ Priority chat support<br />
                            ☑ Mobile app access
                        </p>
                        <button style={{ margin: '10px 0px 3vh 20px', padding: '0px 40px', borderRadius: '40px', backgroundColor: '#1A7A6E', color: 'white' }}>Start Free Trial</button>
                    </fieldset>
                </form>

                <form>
                    <fieldset style={{ borderRadius: '20px', marginTop: '8vh', backgroundColor: 'white', color: '#9EB3B0', padding:'2vh' }}>
                        <legend></legend>
                        <p>ENTERPRISE</p>
                        <b style={{ fontSize: 'xx-large', color: 'black', fontFamily: 'Franklin Gothic Medium' }}>
                            <b style={{ fontSize: 'small' }}>$</b>150<b style={{ fontSize: 'small' }}>/mo</b>
                        </b>
                        <br /><br />
                        <p>For large organizations with custom<br />requirements and compliance needs.</p>
                        <p style={{ fontSize: 'small' }}>
                            ☑ Unlimited team members<br /> 
                            ☑ Unlimited dashboards<br />
                            ☑ Advanced automations (unlimited)<br />
                            ☑ Custom data history<br /> 
                            <span>☑ Dedicated success manager</span><br />
                            ☑ SOC 2 & compliance reports
                        </p>
                        <button style={{ margin: '10px 0px 4vh 20px', padding: '0px 40px', borderRadius: '20px', backgroundColor: 'white', color: '#1A7A6E' }}>Contact sales</button>
                    </fieldset>
                </form>
            </div>
        </div>

        <div id="box5">
            <div id="mobileapp">
                <h1 style={{fontFamily:'playfair', paddingLeft:'70vh', margin:'0%', fontSize:'7vh'}}>Teams that,<i style={{color:'#288075'}}>love</i>clearwave</h1>
                <p style={{paddingLeft:'80vh', fontSize:'small'}}>Don't take our word for it - here's what real teams say after 90</p>
                <p style={{paddingLeft:'107vh', fontSize:'small'}}>days</p>
            </div>
            <br /><br /><br />
            <div className="b10">
                <div className="card tall">
                    <p>★★★★★<br /><br /><br />"We replaced three separate tools<br />with Clearwave and actually have<br />fewer meetings now. The<br /> 
                    automation flows handle the<br />handoffs our team used to spend<br />
                    mornings sorting out. It's the<br />calmest our workflow has ever felt."<br /><br /></p>
                    <div className="profile"><br />
                        <div className="avatar">SL</div>
                        <div><strong>Sarah Lindqvist</strong><br />Head of Operations Stratum IO</div>
                    </div>
                </div>

                <div className="card">
                    <p>★★★★★<br /><br />"The mobile app alone justified the<br />switch. I can review dashboards and<br />
                        approve tasks between meetings<br />without opening my laptop."
                    </p>
                    <div className="profile">
                        <div className="avatar">MR</div>
                        <div><strong>Marcus Reyes</strong><br />Product Director Meridian</div>
                    </div>
                </div>

                <div className="card">
                    <p>★★★★★<br /><br />"Onboarding our 30-person team took<br />one afternoon. The learning curve is<br />genuinely flat."</p>
                    <div className="profile">
                        <div className="avatar">PK</div>
                        <div><strong>Priya Kapoor</strong><br />Engineering Lead Vanta Labs</div>
                    </div>
                </div>

                <div className="card">
                    <p>ahead of what we had. We can finally<br />show stakeholders live data instead of<br />preparing decks."</p>
                    <div className="profile">
                        <div className="avatar">TW</div>
                        <div><strong>Tom Wainwright</strong><br />CFO Pulsar HQ</div>
                    </div>
                </div>

                <div className="card">
                    <p>message. Had a custom integration<br />question answered in under two hours."</p>
                    <div className="profile">
                        <div className="avatar">AN</div>
                        <div><strong>Aiko Nakamura</strong><br />CTO Nexaflow</div>
                    </div>
                </div>
            </div>
        </div>

        <div className="bda" style={{height:'fit-content', width:'100%', backgroundColor:'#F3F8F9', fontFamily:'play', paddingBottom:'100px'}}>
            <div className="container text-center">
                <span className="badge bg-success bg-opacity-10 text-success rounded-pill text-uppercase px-3 py-2 mb-3 small" style={{letterSpacing:'0.05em', marginTop:'18vh'}}>
                    • Integrations
                </span>

                <h2 className="display-5 fw-bold text-dark mx-auto mb-5" style={{maxWidth:'600px', letterSpacing:'-0.02em'}}>
                    Connects with your <span className="text-success" style={{fontFamily:'Playfair Display', fontStyle:'italic', fontWeight:'500'}}>existing stack</span>
                </h2>

                <div className="d-flex flex-wrap justify-content-center gap-3 mx-auto" style={{maxWidth:'850px'}}>
  
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Slack</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Google Sheets</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Google Drive</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Zapier</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Stripe</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">GitHub</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Notion</div>
  
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Mailchimp</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">HubSpot</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Airtable</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Intercom</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Salesforce</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Figma</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Linear</div>
  
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Jira</div>
                    <div className="bg-white border rounded-pill px-4 py-2 text-secondary fw-medium shadow-sm">Webflow</div>
  
                </div>
            </div>
        </div>
        
        <div id="box7">
            <div id="bb7">
                <div id="lastpage">
                    <button id="ma1">● FAQ</button>
                    <br />
                    <h1 id="wf2">Questions,</h1>
                    <h1 id="p22"><i style={{fontFamily:'playfair', color:'#288277'}}>answered</i></h1>
                    <p style={{paddingLeft:'5pc', fontSize:'small'}}>Can't find what you're looking for? Reach our<br />team at hello@clearwave.io - we reply within 2<br />hours.</p>
                    <br /><br />
                    <p style={{fontSize:'smaller', marginLeft:'20vh'}}> ✦ Expand all</p>
                </div>
                <div style={{height:'fit-content', width:'50%', paddingBottom:'20vh'}}> 
                    <hr />
                    <p> is there a free trial <select style={{marginLeft:'80vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> How does pricing work for larger teams? <select style={{marginLeft:'53vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Can I migrate data from another tool? <select style={{marginLeft:'56.4vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> What does the 99.9% uptime SLA mean? <select style={{marginLeft:'53vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Is my data secure? <select style={{marginLeft:'80vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Can I cancel anytime? <select style={{marginLeft:'76vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                </div>
            </div>
            
            <div id="bb8" style={{height:'fit-content', width:'90%', border:'1px solid black', margin:'5vh 0px 0vh 10vh', backgroundColor:'black', borderRadius:'2pc', display:'flex'}}> 
                <div id="mobileapp"><br />
                    <button id="ma1">● GET STARTED TODAY</button>
                    <h1 style={{paddingLeft:'15vh', fontSize:'2pc', margin:'0%', color:'white'}} >Ready For a</h1>
                    <h1 style={{paddingLeft:'15vh', fontSize:'2pc', margin:'0%', color:'#36909A'}}><i style={{fontFamily:'playfair'}}>clearer workflow?</i></h1>
                    <p style={{color:'#2B3F46', padding:'0px 0px 0pc 5pc', fontSize:'13px'}}>Join 50,000+ teams who replaced chaos with clarity. Set up in under 10 minutes.</p>
                </div>
                <div style={{height:'fit-content', width:'fit-content'}}>
                    <button style={{margin:'7pc 0pc 0pc 77vh', borderRadius:'20px', backgroundColor:'#1A7A6E', color:'#9EB3B0'}}><b>"Start Free Trial"</b></button>
                    <button style={{margin:'1pc 0pc 0pc 77.5vh', borderRadius:'20px', backgroundColor:'black', color:'#909B99'}}><b>Schedule a demo</b></button>
                </div>
            </div>
        </div>

        <div id="box8"> 
            <div style={{ height: '35pc', width: '100%', border: '1px solid green', backgroundColor: 'black' }}>
                <div style={{ height: '15pc', width: '80%', margin: '5pc', marginLeft: '9pc', display: 'flex' }}>
                    <div style={{ paddingTop: '3pc', color: '#727C7A', height: 'fit-content', width: 'fit-content' }}>
                        <b style={{ fontSize: 'large', color: 'white' }}>clear</b>
                        <b style={{ fontSize: 'large', color: '#46938B' }}>wave</b>
                        <br /><br />
                        The calm, powerful workspace for<br />teams that want to focus on work -<br />not on managing it.
                    </div>

                    <div style={{ color: '#727C7A', padding: '2pc 0px 0px 7pc', fontSize: 'small', display: 'flex', flexDirection: 'column', gap: '1pc' }}>
                        <span style={{ fontWeight: 'bold', color: '#FFF' }}>PRODUCT</span>
                        <span>Features</span>
                        <span>Mobile App</span>
                        <span>Pricing</span>
                        <span>Integrations</span>
                        <span>Changelog</span>
                    </div>

                    <div style={{ color: '#727C7A', padding: '2pc 0px 0px 10pc', fontSize: 'small', display: 'flex', flexDirection: 'column', gap: '1pc' }}>
                        <span style={{ fontWeight: 'bold', color: '#FFF' }}>COMPANY</span>
                        <span>About</span>
                        <span>Blog</span>
                        <span>Careers</span>
                        <span>Press Kit</span>
                        <span>Status</span>
                    </div>

                    <div style={{ color: '#727C7A', padding: '2pc 0px 0px 10pc', fontSize: 'small', display: 'flex', flexDirection: 'column', gap: '1pc' }}>
                        <span style={{ fontWeight: 'bold', color: '#FFF' }}>SUPPORT</span>
                        <span>Help Center</span>
                        <span>Documentation</span>
                        <span>Security</span>
                        <span>Contact</span>
                        <span>Community</span>
                    </div>
                </div>

                <hr style={{ borderColor: '#727C7A', marginLeft: '3pc', marginRight: '3pc' }} />
                <br />

                <div style={{ color: '#727C7A', paddingLeft: '5vh', display: 'flex', gap: '30pc', fontSize: 'small' }}>
                    <span style={{paddingLeft:'15vh'}}>©2026 Clearwave. Design by TemplateMo</span>
                    <span>
                        Policy 
                        <span style={{paddingLeft:'5vh'}}>Terms Of Service</span>
                        <span style={{paddingLeft:'5vh'}}>Cookie Policy</span>
                    </span>
                </div>
            </div>
        </div>
    </div>  
  )
}

export default SecondProject