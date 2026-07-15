import React from 'react'
import Navbar from './components/Navbar'
import screen1 from './assets/screen1.jpg'
import screen2 from './assets/screen2.jpg'
import screen3 from './assets/screen3.jpg'
import screen4 from './assets/screen4.jpg'
import screen5 from './assets/screen5.jpg'

const SecondProject = () => {
  return (
    <div className="w-full bg-white text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
      <Navbar />
      
    
      <section className="hero-section py-12 md:py-20 flex items-center min-h-[120vh]">
        <div className="container mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
    
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-slate-50 text-emerald-700 border border-slate-200 mb-6 px-4 py-1.5 text-sm font-medium shadow-sm">
              <i className="bi bi-plus-circle-fill"></i> Rated #1 Productivity SaaS of 2024
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight mb-6">
              Your workflow, <br />
              <span className="font-normal italic text-teal-700">finally clear.</span>
            </h1>
    
            <p className="text-lg text-slate-600 max-w-xl mb-8 leading-relaxed">
              Clearwave unifies your team's projects, data, and communication into one calm, focused surface. Less noise, more done.
            </p>
            
            <div className="flex flex-wrap items-center gap-4 mb-12">
              <a href="#" className="inline-flex items-center justify-center bg-[#1A7A6E] text-white font-medium hover:bg-[#146157] transition-colors rounded-full px-6 py-3 text-base shadow-sm">
                Start Free – No Card &rarr;
              </a>
              <a href="#" className="inline-flex items-center justify-center text-slate-700 font-semibold border border-slate-600 hover:bg-slate-50 transition-colors rounded-full px-6 py-3 text-base">
                &#9654; See it in action
              </a>
            </div>
    
            <div className="flex flex-wrap items-center gap-6 text-slate-500 text-sm font-medium"> 
              <div className="flex items-center gap-1.5"><i className="bi bi-shield-check text-emerald-600"></i> SOC 2 Certified</div>
              <div className="flex items-center gap-1.5">⚡ 99.9% Uptime SLA</div>
              <div className="flex items-center gap-1.5">👥 50K+ Teams</div>
            </div>
          </div>

        
          <div className="relative p-4 lg:p-12 flex justify-center lg:justify-end">
            

            <div className="absolute top-0 right-0/12 bg-teal-600 text-white p-3 px-4 rounded-xl shadow-lg z-10 animate-bounce-slow">
              <div className="fw-bold text-xl leading-none font-bold">&uarr; 34%</div>
              <div className="opacity-80 text-[10px] tracking-wider uppercase whitespace-nowrap">Output this week</div>
            </div>


            <div className="w-full max-w-md bg-white border border-slate-100 rounded-2xl shadow-xl p-6 relative">
              <div className="flex gap-1.5 mb-6">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              </div>
        
              <h3 className="text-sm font-semibold mb-4 text-slate-700">Team Performance</h3>
        
    
              <div className="flex items-end justify-between gap-2 mb-6 h-32 bg-slate-50 p-3 rounded-xl">
                <div className="w-full bg-slate-200 rounded-t transition-all hover:bg-slate-300" style={{ height: '35%' }}></div>
                <div className="w-full bg-slate-200 rounded-t transition-all hover:bg-slate-300" style={{ height: '48%' }}></div>
                <div className="w-full bg-slate-200 rounded-t transition-all hover:bg-slate-300" style={{ height: '38%' }}></div>
                <div className="w-full bg-teal-500 rounded-t" style={{ height: '70%' }}></div>
                <div className="w-full bg-slate-200 rounded-t transition-all hover:bg-slate-300" style={{ height: '55%' }}></div>
                <div className="w-full bg-teal-500 rounded-t" style={{ height: '82%' }}></div>
                <div className="w-full bg-slate-200 rounded-t transition-all hover:bg-slate-300" style={{ height: '62%' }}></div>
                <div className="w-full bg-teal-600 rounded-t" style={{ height: '85%' }}></div>
              </div>
        
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-lg text-slate-900">94%</div>
                  <div className="text-slate-500 text-[11px]">Task Rate</div>
                  <div className="font-semibold text-emerald-600 text-[10px] mt-0.5">+12%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-lg text-slate-900">2.4k</div>
                  <div className="text-slate-500 text-[11px]">Active Users</div>
                  <div className="font-semibold text-emerald-600 text-[10px] mt-0.5">+8%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="font-bold text-lg text-slate-900">18h</div>
                  <div className="text-slate-500 text-[11px]">Saved / wk</div>
                  <div className="font-semibold text-emerald-600 text-[10px] mt-0.5">+24%</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-3 left-4 bg-white p-2 px-6  rounded-xl shadow-lg border border-slate-100 flex items-center gap-3 z-10">
              <div className="bg-teal-600 text-white rounded-lg flex items-center justify-center w-7 h-7 flex-shrink-0 text-sm">✦</div>
              <div>
                <h5 className="m-0 font-semibold text-slate-800 text-xs">New integration</h5>
                <p className="m-0 text-slate-400 text-[10px] whitespace-nowrap">Slack connected · just now</p>
              </div>
            </div>
          </div>

        </div>
      </section>
      
      <footer className="py-12 bg-slate-50 border-y border-slate-100 text-[#93ACA8]">
        <div className="container mx-auto px-6 text-center">
          <div className="text-sm font-medium uppercase tracking-wider mb-6 text-slate-400">Trusted by forward-thinking teams at</div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center opacity-85">
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-grid-1x2-fill text-teal-600"></i> Nexaflow</div>
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-compass-fill text-teal-600"></i> Meridian</div>
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-triangle-fill text-teal-600"></i> Vanta Labs</div>
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-square-fill text-teal-600"></i> Pulsar HQ</div>
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-file-person text-teal-600"></i> Arclight</div>
            <div className="flex items-center justify-center gap-2 font-semibold text-slate-600"><i className="bi bi-briefcase-fill text-teal-600"></i> Korova Co.</div>
          </div>
        </div>
      </footer>
      
      <div className="bg-[#F3F9F9] py-16 font-sans">
        <section className="container mx-auto px-6 text-center">
          <div className="flex justify-center mb-4">
            <span className="bg-teal-100 text-teal-800 text-xs font-bold tracking-wider px-3 py-1.5 rounded-full uppercase">
              • Mobile App
            </span>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-1">Your workspace,</h2>
          <h2 className="text-3xl md:text-4xl font-serif italic text-teal mb-4">in your pocket</h2>
          
          <div className="max-w-xl mx-auto mb-8">
            <p className="text-slate-600 text-sm leading-relaxed">
              The Clearwave mobile app brings every dashboard, task, and notification to you — beautifully adapted for any screen.
            </p>
          </div>
          
          <div className="flex items-center justify-center gap-2 text-slate-300 mb-8">
            <i className="bi bi-caret-left text-slate-400 cursor-pointer hover:text-teal-600"></i> 
            <i className="bi bi-circle-fill text-[8px] text-teal-600"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-caret-right text-slate-400 cursor-pointer hover:text-teal-600"></i>
          </div> 
      
            <div className="row align-items-end justify-content-center g-2 phone-display-container ">
                              
                <div className="col d-none d-lg-block side-phone-outer">
                    <img src={screen1} alt="App Screen" className="mockup-img"/>
                </div>
                      
                <div className="col col-sm-4 col-md-3 col-lg side-phone-inner">
                  <img src={screen2} alt="App Screen" className="mockup-img"/>
                </div>
                      
                <div className="col col-sm-4 col-md-4 col-lg center-phone">
                    <img src={screen3} alt="App Screen" class="mockup-img"/>
                </div>
                      
                <div className="col col-sm-4 col-md-3 col-lg side-phone-inner">
                    <img src={screen4} alt="App Screen" class="mockup-img"/>
                </div>
                      
                <div className="col d-none d-lg-block side-phone-outer">
                    <img src={screen5} alt="App Screen" class="mockup-img"/>
                </div>
            </div>
            <br/><br/>
            <div className="flex items-center justify-center gap-2 text-slate-300 mb-8">
            <i className="bi bi-caret-left text-slate-400 cursor-pointer hover:text-teal-600"></i> 
            <i className="bi bi-circle-fill text-[8px] text-teal-600"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-circle-fill text-[8px]"></i> 
            <i className="bi bi-caret-right text-slate-400 cursor-pointer hover:text-teal-600"></i>
          </div> 
        </section>
      </div>

      
      <div className="bg-[#E7F2F1] py-20 font-sans">
        <section className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#D8E9E7] text-[#247E74] text-xs font-bold tracking-widest px-4 py-1.5 rounded-full uppercase">
              • PLATFORM FEATURE
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">Built for <span className="font-serif italic font-normal text-teal-700">clarity</span></h2>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">at every scale</h2>
            <p className="text-slate-600 text-sm max-w-md mx-auto mt-4 leading-relaxed">
              Every feature is designed to reduce friction and surface what matters. No bloat, no configuration maze.
            </p>
          </div>

        
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto mb-20">
            <div>
              <p className="text-xs font-bold text-[#1A7A6E] tracking-widest mb-2">01 - UNIFIED DASHBOARD</p>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Every metric, one calm surface</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Pull data from any source into a single, composable view. Share live dashboards with stakeholders—no exports, no screenshots.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">✅ Drag-and-drop widget builder</li>
                <li className="flex items-center gap-2">✅ Real-time data sync across all sources</li>
                <li className="flex items-center gap-2">✅ Role-based sharing with granular permissions</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-6 border border-slate-100">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <small className="text-slate-400 text-xs block mb-1">Monthly Revenue</small>
                  <span className="text-xl font-bold text-slate-900">$84.2k</span>
                  <div className="h-1 bg-emerald-500 rounded mt-2 w-full"></div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <small className="text-slate-400 text-xs block mb-1">Active Users</small>
                  <span className="text-xl font-bold text-slate-900">12,481</span>
                  <div className="h-1 bg-slate-200 rounded mt-2 w-full"></div>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <small className="text-slate-500 font-bold text-xs block mb-3">Recent Activity</small>
                <div className="flex justify-between items-center py-2 border-b border-slate-200/60 text-sm">
                  <span className="text-slate-700">Q3 Report synced</span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded">Done</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200/60 text-sm">
                  <span className="text-slate-700">Team review pending</span>
                  <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded">Active</span>
                </div>
                <div className="flex justify-between items-center pt-2 text-sm">
                  <span className="text-slate-700">Analytics export</span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded">Queued</span>
                </div>
              </div>
            </div>
          </div>
          
        
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-30 items-center max-w-5xl mx-auto mb-20">
            <div className="order-2 lg:order-1 bg-white rounded-3xl shadow-md p-6 border border-slate-100">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4 text-sm font-mono space-y-2.5">
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-700">Weekly digest → #Slack</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-0.5 rounded">Running</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-700">Lead scored → Sales</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-0.5 rounded">Running</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-200/60">
                  <span className="text-slate-700">Invoice due → CFO</span>
                  <span className="bg-teal-100 text-teal-800 text-xs px-2 py-0.5 rounded">Active</span>
                </div>
                <div className="flex justify-between items-center pt-1.5">
                  <span className="text-slate-400">Report sync → Drive</span>
                  <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded">Paused</span>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-7 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <small className="text-slate-400 text-[11px] block mb-1">Hours Saved This Month</small>
                  <span className="text-xl font-bold text-slate-900">148h</span>
                  <div className="h-1 bg-emerald-500 rounded mt-2 w-full"></div>
                </div>
                <div className="col-span-5 bg-slate-50 p-4 rounded-2xl border border-slate-100 flex flex-column justify-center">
                  <small className="text-slate-400 text-[11px] block mb-1">Flows</small>
                  <span className="text-xl font-bold text-slate-900">24</span>
                </div>
              </div>
            </div>

            <div className="order-2 lg:order-4 ">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Routines that run <span className="font-serif italic font-normal text-teal-700">themselves</span></h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Build automation flows with natural language. Clearwave understands your intent and suggests the next step — no flowchart diagrams needed.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">✅ Natural language automation builder</li>
                <li className="flex items-center gap-2">✅ 500+ pre-built trigger templates</li>
                <li className="flex items-center gap-2">✅ Full audit trail for every action</li>
              </ul>
            </div>
          </div>

        
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto mb-16">
            <div>
              <p className="text-xs font-bold text-[#1A7A6E] tracking-widest mb-2">03 - TEAM COLLABORATION</p>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Comments, context <br />and <span className="font-serif italic font-normal text-teal-700">clarity</span></h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Annotate anything, assign tasks inline, and resolve conversations without switching tabs. The work and the discussion stay together.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                <li className="flex items-center gap-2">✅ Inline comments on any data point</li>
                <li className="flex items-center gap-2">✅ Threaded task assignments</li>
                <li className="flex items-center gap-2">✅ Real-time presence and live cursors</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-6 border border-slate-100">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <small className="text-slate-400 text-xs block mb-1">Online Now</small>
                  <div className="flex gap-1 text-slate-600 text-lg mt-1">
                    <i className="bi bi-c-circle-fill text-blue-500"></i>
                    <i className="bi bi-r-circle-fill text-teal-500"></i>
                    <i className="bi bi-p-circle-fill text-purple-500"></i>
                    <i className="bi bi-plus-circle-fill text-slate-300"></i>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <small className="text-slate-400 text-xs block mb-1">Open Tasks</small>
                  <span className="text-xl font-bold text-slate-900">37</span>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <small className="text-slate-500 font-bold text-xs block mb-3">Recent Comments</small>
                <div className="flex justify-between items-center py-2 border-b border-slate-200/60 text-sm">
                  <span className="text-slate-700">Alex → Q3 chart updated</span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded">Resolved</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-slate-200/60 text-sm">
                  <span className="text-slate-700">Kim → Review needed</span>
                  <span className="bg-amber-100 text-amber-800 text-xs px-2 py-0.5 rounded">Open</span>
                </div>
                <div className="flex justify-between items-center pt-2 text-sm">
                  <span className="text-slate-700">Maya → Shipped</span>
                  <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded">Done</span>
                </div>
              </div>
            </div>
          </div>

          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto pt-12 border-t border-slate-300/60">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-850">17k<span className="text-xl align-top font-semibold text-teal-600">+</span></h2>
              <div className="font-bold text-slate-700 text-sm mt-1">Teams Worldwide</div>
              <small className="text-slate-500 text-xs">Across 80+ countries</small>
            </div>
            <div className="border-l border-slate-300/60 pl-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-850">11%</h2>
              <div className="font-bold text-slate-700 text-sm mt-1">Avg. Productivity Gain</div>
              <small className="text-slate-500 text-xs">In first 30 days</small>
            </div>
            <div className="border-l border-slate-300/60 pl-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-850">99.9%</h2>
              <div className="font-bold text-slate-700 text-sm mt-1">Uptime SLA</div>
              <small className="text-slate-500 text-xs">Guaranteed and monitored</small>
            </div>
            <div className="border-l border-slate-300/60 pl-6">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-850">6h</h2>
              <div className="font-bold text-slate-700 text-sm mt-1">Saved Weekly / Team</div>
              <small className="text-slate-500 text-xs">Across all standard plans</small>
            </div>
          </div>
        </section>
      </div>

      <div className="bg-[#F3F8F9] py-20">
        <div className="container mx-auto px-6 text-center max-w-5xl">
          <span className="inline-block bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold tracking-widest px-3 py-1 rounded-full uppercase mb-4">
            ● pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">Simple, <span className="font-serif italic font-normal text-teal-700">transparent</span> pricing</h2>
          <p className="text-slate-600 text-sm mb-8">No hidden fees. No surprise overages. Cancel anytime.</p>
          
          <div className="flex items-center justify-center gap-3 text-sm font-medium mb-12">
            <span className="text-teal-700">Monthly</span>
            <button className="w-12 h-6 bg-teal-700 rounded-5 p-0.5 flex items-center justify-start transition-all">
              <span className="w-4 h-4 bg-white rounded-full shadow"></span>
            </button>
            <span className="text-slate-500">Annual</span>
            <span className="bg-teal-100 text-teal-800 text-xs font-bold px-2 py-0.5 rounded-full">save 35%</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch text-left w-[fit-content] "style={{paddingLeft:'1vh'}}>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm ">
              <div >
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2 ">STARTER</p>
                <div className="text-slate-900 font-bold text-4xl mb-4 flex items-baseline">
                  <span className="text-xl">$</span>20<span className="text-sm font-medium text-slate-400">/mo</span>
                </div>
                <p className="text-slate-500 text-sm mb-6">For individuals and small teams getting started with structured workflows.</p>
                <hr className="border-slate-100 mb-6" />
                <ul className="text-slate-600 text-xs space-y-3 font-medium">
                  <li>✅ Up to 5 team members</li>
                  <li>✅ 10 active dashboards</li>
                  <li>✅ Basic automations (50/mo)</li>
                  <li>✅ 7-day data history</li>
                  <li>✅ Email support</li>
                </ul>
              </div>
              <button className="w-full mt-8 border border-slate-200 text-teal-600 font-medium  py-2.5 rounded-5 ">
                Start Free Trial
              </button>
            </div>

            <div className="bg-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl relative scale-105 border-2 border-teal-600">
              <span className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-teal-600 text-white text-xs font-bold tracking-wider px-3 py-1 rounded-full uppercase">
                Most Popular
              </span>
              <div>
                <p className="text-xs font-bold tracking-wider text-teal-400 uppercase mb-2 mt-2">PROFESSIONAL</p>
                <div className="font-bold text-4xl mb-4 flex items-baseline">
                  <span className="text-xl">$</span>60<span className="text-sm font-medium text-slate-400">/mo</span>
                </div>
                <p className="text-slate-400 text-sm mb-6">For growing teams that need powerful automation and advanced reporting.</p>
                <hr className="border-slate-800 mb-6" />
                <ul className="text-slate-300 text-xs space-y-3 font-medium">
                  <li>✅ Up to 25 team members</li>
                  <li>✅ Unlimited dashboards</li>
                  <li>✅ Advanced automations (unlimited)</li>
                  <li>✅ 90-day data history</li>
                  <li>✅ Priority chat support</li>
                  <li>✅ Mobile app access</li>
                </ul>
              </div>
              <button className="w-full mt-8 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-5 transition-colors">
                Start Free Trial
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-2">ENTERPRISE</p>
                <div className="text-slate-900 font-bold text-4xl mb-4 flex items-baseline">
                  <span className="text-xl">$</span>150<span className="text-sm font-medium text-slate-400">/mo</span>
                </div>
                <p className="text-slate-500 text-sm mb-6">For large organizations with custom requirements and compliance needs.</p>
                <hr className="border-slate-100 mb-6" />
                <ul className="text-slate-600 text-xs space-y-3 font-medium">
                  <li>✅ Unlimited team members</li>
                  <li>✅ Unlimited dashboards</li>
                  <li>✅ Advanced automations (unlimited)</li>
                  <li>✅ Custom data history</li>
                  <li>✅ Dedicated success manager</li>
                  <li>✅ SOC 2 & compliance reports</li>
                </ul>
              </div>
              <button className="w-full mt-8 border border-[#1A7A6E] text-[#1A7A6E] font-medium hover:bg-slate-50 py-2.5 rounded-5 transition-colors">
                Contact sales
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">Teams that <span className="font-serif italic font-normal text-teal-700">love</span> Clearwave</h2>
            <p className="text-slate-500 text-sm max-w-md mx-auto">Don't take our word for it - here's what real teams say after 90 days.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm row-span-2">
              <div className="text-amber-500 mb-4">★★★★★</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                "We replaced three separate tools with Clearwave and actually have fewer meetings now. The automation flows handle the handoffs our team used to spend mornings sorting out. It's the calmest our workflow has ever felt."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-teal-100 text-teal-800 rounded-full font-bold flex items-center justify-center text-xs">SL</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Sarah Lindqvist</h4>
                  <small className="text-slate-400 block text-[10px]">Head of Operations · Stratum IO</small>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="text-amber-500 mb-4">★★★★★</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                "The mobile app alone justified the switch. I can review dashboards and approve tasks between meetings without opening my laptop."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-teal-100 text-teal-800 rounded-full font-bold flex items-center justify-center text-xs">MR</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Marcus Reyes</h4>
                  <small className="text-slate-400 block text-[10px]">Product Director · Meridian</small>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="text-amber-500 mb-4">★★★★★</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                "Onboarding our 30-person team took one afternoon. The learning curve is genuinely flat."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-teal-100 text-teal-800 rounded-full font-bold flex items-center justify-center text-xs">PK</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Priya Kapoor</h4>
                  <small className="text-slate-400 block text-[10px]">Engineering Lead · Vanta Labs</small>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="text-amber-500 mb-4">★★★★★</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                "Ahead of what we had. We can finally show stakeholders live data instead of preparing decks."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-teal-100 text-teal-800 rounded-full font-bold flex items-center justify-center text-xs">TW</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Tom Wainwright</h4>
                  <small className="text-slate-400 block text-[10px]">CFO · Pulsar HQ</small>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
              <div className="text-amber-500 mb-4">★★★★★</div>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                "Message. Had a custom integration question answered in under two hours."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-teal-100 text-teal-800 rounded-full font-bold flex items-center justify-center text-xs">AN</div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Aiko Nakamura</h4>
                  <small className="text-slate-400 block text-[10px]">CTO · Nexaflow</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#F3F8F9] py-20 border-t border-slate-200/60">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <span className="bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold tracking-widest px-3 py-1.5 rounded-full uppercase mb-4 inline-block">
            • Integrations
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-10 max-w-xl mx-auto tracking-tight">
            Connects with your <span className="font-serif italic font-normal text-teal-700">existing stack</span>
          </h2><br/><br/>
          <div className="flex flex-wrap justify-center gap-3">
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

      <div className="py-20 bg-white">
        <div className="container d-flex  gap-12 " >
          
          <div className="lg:col-span-4 py-12">
            <span className="inline-block bg-teal-50 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase mb-4">• FAQ</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Questions, <br /><span className="font-serif italic text-teal-700 font-normal">answered</span></h2>
            <p className="text-slate-500 text-xs leading-relaxed mb-6">
              Can't find what you're looking for? Reach our<br/> team at <a href="mailto:hello@clearwave.io" className="text-teal-700 font-medium ">hello@clearwave.io</a> — we reply within 2<br/>hours.
            </p>
            <button className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1">✦ Expand all</button>
          </div>

          <div style={{height:'fit-content', width:'60%', paddingLeft:'20vh'}}> 
                    <hr />
                    <p> is there a free trial <select style={{marginLeft:'65vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> How does pricing work for larger teams? <select style={{marginLeft:'38vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Can I migrate data from another tool? <select style={{marginLeft:'41vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> What does the 99.9% uptime SLA mean? <select style={{marginLeft:'37vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Is my data secure? <select style={{marginLeft:'64vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                    <p> Can I cancel anytime? <select style={{marginLeft:'60vh', backgroundColor:'#E7F2F1', borderRadius:'30%'}}></select></p> 
                    <hr />
                </div>
        </div>

        <div className="container mx-auto px-6 max-w-5xl mt-20">
          <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl">
            <div>
              <span className="bg-slate-800 text-teal-400 text-[10px] font-bold tracking-widest px-3 py-1 rounded-full uppercase block w-fit mb-4"><i class="bi bi-stars"></i> GET STARTED TODAY</span>
              <h2 className="text-3xl font-bold mb-2">Ready For a <span className="font-serif italic text-teal-400 font-normal">clearer workflow?</span></h2>
              <p className="text-slate-400 text-sm max-w-md">Join 50,000+ teams who replaced chaos with clarity. Set up in under 10 minutes.</p>
            </div>
            <div className="flex flex-col  gap-4 w-full md:w-auto">
              <button className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-2 rounded-5 shadow transition-colors text-sm whitespace-nowrap">
                Start Free Trial
              </button>
              <button className="border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold px-4 py-2 rounded-5 transition-colors text-sm whitespace-nowrap">
                Schedule a demo
              </button>
            </div>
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
        </div></div>
  )
}

export default SecondProject