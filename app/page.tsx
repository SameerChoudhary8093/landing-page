import React from 'react';

export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800 bg-white">
      {/* Top Bar */}
      <div className="bg-[#0b1739] text-white text-xs py-2 px-4 flex justify-between items-center opacity-90 border-b border-gray-700">
        <div className="flex gap-4 items-center">
          <div className="flex items-center gap-2">
            <img src="/call.png" alt="Call" className="w-4 h-4" />
            <span>83066 94440</span>
          </div>
          <div className="flex items-center gap-2">
            <img src="/mail.png" alt="Mail" className="w-4 h-4" />
            <span>admissions@gyanvihar.org</span>
          </div>
        </div>
        <div className="flex gap-4 items-center">
          <a href="#" className="hover:text-yellow-400">Alumni</a>
          <a href="#" className="hover:text-yellow-400">Research</a>
          <a href="#" className="hover:text-yellow-400">Placements</a>
          <a href="#" className="hover:text-yellow-400">Staff Portal</a>
          <div className="relative flex items-center justify-center gap-2 px-3 py-1 rounded-md" style={{width: '100px', height: '30px', background: '#0D244B', border: '1px solid #FFFFFF', borderRadius: '5px'}}>
            <img src="/eng.png" alt="English" style={{width: '20px', height: '20px'}} className="relative" />
            <span style={{
              fontFamily: 'Lato',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '21px',
              color: '#FFFFFF'
            }}>English</span>
          </div>
        </div>
      </div>

      {/* Navigation Section */}
      <section className="relative mx-auto" style={{width: '1280px', height: '80px', background: '#FFFFFF', opacity: 1}}>
        <div className="flex items-center justify-between h-full" style={{paddingLeft: '38px', paddingRight: '40px'}}>
          {/* SGVU Logo */}
          <img src="/SGVU-logo.png" alt="SGVU Logo" style={{width: '245.15px', height: '58.85px'}} />
          
          {/* Navigation Buttons */}
          <div className="hidden lg:flex items-center" style={{width: '563.32px', height: '21.5px'}}>
            <div className="flex items-center" style={{gap: '32px'}}>
              {['ADMISSION', 'PROGRAMS', 'SCHOLARSHIPS', 'CAMPUS LIFE', 'ABOUT SGVU'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="inline-flex items-center whitespace-nowrap"
                  style={{
                    height: '21.5px',
                    borderBottom: item === 'ADMISSION' ? '2px solid #007BFF' : '2px solid transparent',
                    fontFamily: 'Lato',
                    fontWeight: 900,
                    fontSize: '13px',
                    lineHeight: '19.5px',
                    letterSpacing: '0.32px',
                    textTransform: 'uppercase',
                    color: '#0D244B',
                  }}
                >
                  {item === 'ADMISSION' ? 'ADMISSIONS' : item}
                </a>
              ))}
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="flex items-center gap-3" style={{width: '215.73px', height: '34px'}}>
            <button className="rounded-full font-bold uppercase transition" style={{
              width: '118.92px',
              height: '34px',
              borderRadius: '9999px',
              background: '#C1963F',
              color: '#FFFFFF'
            }}>
              <span style={{
                width: '70.92px',
                height: '18px',
                top: '8px',
                left: '24px',
                fontFamily: 'Lato',
                fontWeight: 900,
                fontStyle: 'Black',
                fontSize: '12px',
                lineHeight: '18px',
                letterSpacing: '0px',
                textAlign: 'center',
                verticalAlign: 'middle',
                textTransform: 'uppercase',
                color: '#FFFFFF'
              }}>Apply Now</span>
            </button>
            <button className="rounded-full font-bold uppercase transition" style={{
              width: '84.81px',
              height: '34px',
              borderRadius: '9999px',
              background: '#0D244B',
              color: '#FFFFFF'
            }}>
              <span style={{
                width: '38px',
                height: '18px',
                top: '8px',
                left: '23px',
                fontFamily: 'Lato',
                fontWeight: 900,
                fontStyle: 'Black',
                fontSize: '12px',
                lineHeight: '18px',
                letterSpacing: '0px',
                textAlign: 'center',
                verticalAlign: 'middle',
                textTransform: 'uppercase',
                color: '#FFFFFF'
              }}>Login</span>
            </button>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="bg-[#0b1739] text-white relative py-16 px-6 lg:px-20 overflow-hidden">
        {/* Background Graphic Placeholder */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://via.placeholder.com/1500')] bg-cover bg-center"></div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 relative z-10">
          <div className="w-full lg:w-3/5">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
              SGVU's Final-Year students<br />
              getting <span className="underline" style={{ color: '#C1963F' }}>Highest Package</span>
            </h1>

            <div
              className="inline-block mb-6"
              style={{
                width: '222px',
                height: '99px',
                top: '3.8px',
                opacity: 1,
                borderRadius: '7.86px',
                borderWidth: '0.98px',
                background: '#FFFFFF1A',
                border: '0.98px solid #FFFFFF33',
                backdropFilter: 'blur(3.927804946899414px)',
                WebkitBackdropFilter: 'blur(3.927804946899414px)',
                paddingLeft: '16.69px',
                paddingRight: '16.69px',
                paddingTop: '10px',
              }}
            >
              <div className="flex items-end" style={{ height: '48px' }}>
                <span
                  style={{
                    width: '94px',
                    height: '48px',
                    top: '-1px',
                    opacity: 1,
                    fontFamily: 'Lato',
                    fontWeight: 900,
                    fontSize: '47.13px',
                    lineHeight: '47.13px',
                    letterSpacing: '0px',
                    verticalAlign: 'middle',
                    color: '#FFFFFF',
                    display: 'inline-block',
                  }}
                >
                  ₹1.8
                </span>
                <span
                  style={{
                    width: '66px',
                    height: '28px',
                    top: '19.13px',
                    left: '96.77px',
                    opacity: 1,
                    fontFamily: 'Lato',
                    fontWeight: 900,
                    fontSize: '19.64px',
                    lineHeight: '27.49px',
                    letterSpacing: '0px',
                    verticalAlign: 'middle',
                    color: '#FFFFFF',
                    display: 'inline-block',
                    marginBottom: '4px',
                    marginLeft: '2.77px',
                  }}
                >
                  CRORE
                </span>
              </div>

              <div
                style={{
                  width: '183px',
                  height: '15px',
                  top: '67.75px',
                  left: '16.69px',
                  opacity: 1,
                  fontFamily: 'Lato',
                  fontWeight: 900,
                  fontSize: '9.82px',
                  lineHeight: '14.73px',
                  letterSpacing: '1.96px',
                  verticalAlign: 'middle',
                  textTransform: 'uppercase',
                  color: '#CBD5E1',
                  marginTop: '9.75px',
                  whiteSpace: 'nowrap',
                }}
              >
                INTERNATIONAL PLACEMENT
              </div>
            </div>

            <p 
              style={{
                width: '605px',
                height: '28px',
                transform: 'rotate(0deg)',
                opacity: 1,
                top: '15.71px',
                fontFamily: 'Lato',
                fontWeight: 700,
                fontStyle: 'Bold',
                fontSize: '19.64px',
                lineHeight: '27.49px',
                letterSpacing: '0px',
                verticalAlign: 'middle',
                color: '#CBD5E1',
                marginBottom: '24px',
                position: 'relative'
              }}
            >
              2000+ SGVU students selected at packages of <span style={{ color: '#C1963F', fontFamily: 'Lato', fontWeight: 700, fontStyle: 'Bold', fontSize: '19.64px', lineHeight: '27.49px', letterSpacing: '0px', verticalAlign: 'middle' }}>₹10 Lakh - ₹1.8 Crore*</span>
            </p>

            <div style={{width: '671px', height: '86.41171264648438px', transform: 'rotate(0deg)', opacity: 1, position: 'relative', marginTop: '23.57px'}}>
              {/* Student Images Container */}
              <div className="relative" style={{width: '671px', height: '86.41171264648438px'}}>
                {/* Image 1 */}
                <div className="absolute" style={{
                  width: '78.55609893798828px',
                  height: '78.55609893798828px',
                  transform: 'rotate(0deg)',
                  opacity: 1,
                  top: '7.86px',
                  borderRadius: '9818.53px',
                  border: '3.93px solid #C1963F',
                  background: '#FFFFFF01',
                  boxShadow: '0px 24.55px 49.1px -11.78px #00000040',
                  overflow: 'hidden',
                  zIndex: 3
                }}>
                  <img src="/Ishan Mathur.svg" alt="Student 1" className="w-full h-full object-cover" />
                </div>
                <div className="absolute text-white font-bold text-center" style={{
                  fontSize: '14px',
                  lineHeight: '21px',
                  letterSpacing: '-0.28px',
                  width: '60px',
                  top: '92px',
                  left: '0px',
                  zIndex: 3
                }}>1.8 CR</div>
                
                {/* Image 2 */}
                <div className="absolute" style={{
                  width: '78.55609893798828px',
                  height: '78.55609893798828px',
                  transform: 'rotate(0deg)',
                  opacity: 1,
                  top: '7.86px',
                  left: '62.84px',
                  borderRadius: '9818.53px',
                  border: '3.93px solid #C1963F',
                  background: '#FFFFFF01',
                  boxShadow: '0px 24.55px 49.1px -11.78px #00000040',
                  overflow: 'hidden',
                  zIndex: 2
                }}>
                  <img src="/Shobhit Poddar.svg" alt="Student 2" className="w-full h-full object-cover" />
                </div>
                <div className="absolute text-white font-bold text-center" style={{
                  fontSize: '14px',
                  lineHeight: '21px',
                  letterSpacing: '-0.28px',
                  width: '60px',
                  top: '92px',
                  left: '62.84px',
                  zIndex: 2
                }}>40 LPA</div>
                
                {/* Image 3 */}
                <div className="absolute" style={{
                  width: '78.55609893798828px',
                  height: '78.55609893798828px',
                  transform: 'rotate(0deg)',
                  opacity: 1,
                  top: '7.86px',
                  left: '125.69px',
                  borderRadius: '9818.53px',
                  border: '3.93px solid #C1963F',
                  background: '#FFFFFF01',
                  boxShadow: '0px 24.55px 49.1px -11.78px #00000040',
                  overflow: 'hidden',
                  zIndex: 1
                }}>
                  <img src="/Srijan Sah.svg" alt="Student 3" className="w-full h-full object-cover" />
                </div>
                <div className="absolute text-white font-bold text-center" style={{
                  fontSize: '14px',
                  lineHeight: '21px',
                  letterSpacing: '-0.28px',
                  width: '60px',
                  top: '92px',
                  left: '125.69px',
                  zIndex: 1
                }}>20 LPA</div>
              </div>
              
              {/* JOIN THEM TODAY Button */}
              <div style={{
                position: 'absolute',
                top: '30.63px',
                left: '188.53px',
                zIndex: 4
              }}>
                <button className="bg-[#0D244B] text-white px-4 py-2 rounded-full font-bold" style={{
                  width: '103px',
                  height: '33px',
                  fontFamily: 'Lato',
                  fontWeight: 900,
                  fontSize: '11.29px',
                  lineHeight: '10.78px',
                  letterSpacing: '-0.28px',
                  textTransform: 'uppercase',
                  borderRadius: '16.5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>JOIN THEM TODAY</button>
              </div>
            </div>
          </div>

          {/* Form Box */}
          <div className="w-full lg:w-2/5">
            <div className="bg-white text-gray-800 p-8 rounded-xl shadow-2xl relative">
              <div className="text-center mb-6">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full uppercase">Admissions Open 2024-25</span>
                <h2 className="text-2xl font-bold mt-3 text-[#0b1739]">Enquire/Apply Now</h2>
              </div>

              <form className="space-y-4">
                <input type="text" placeholder="Enter Full Name*" className="w-full p-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500" />
                <input type="email" placeholder="Enter Email*" className="w-full p-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500" />
                <div className="flex gap-2">
                  <select className="w-1/4 p-3 border border-gray-300 rounded text-sm bg-gray-50 focus:outline-none">
                    <option>+91</option>
                  </select>
                  <input type="tel" placeholder="Mobile Number*" className="w-3/4 p-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500" />
                </div>
                <div className="flex gap-2">
                  <input type="text" placeholder="Enter OTP" className="w-2/3 p-3 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500" />
                  <button type="button" className="w-1/3 bg-gray-200 text-xs font-bold rounded">Get OTP</button>
                </div>
                <select className="w-full p-3 border border-gray-300 rounded text-sm bg-gray-50 text-gray-500 focus:outline-none">
                  <option>Select Discipline*</option>
                </select>
                <select className="w-full p-3 border border-gray-300 rounded text-sm bg-gray-50 text-gray-500 focus:outline-none">
                  <option>Select Program*</option>
                </select>

                <div className="flex items-start gap-2 mt-4 text-xs text-gray-500">
                  <input type="checkbox" className="mt-1" />
                  <p>I agree to receive information regarding my submitted enquiry by SGVU via Email/SMS/Calls.</p>
                </div>

                <button type="submit" className="w-full bg-[#0b1739] text-white p-3 rounded font-bold uppercase mt-2 hover:bg-blue-900 transition shadow-lg">Submit</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations Banner */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 gap-6">
          <div className="w-32 h-16 bg-gray-200 flex justify-center items-center text-xs text-gray-500 uppercase">Logo Placeholder</div>
          <div className="flex-1 flex justify-center items-center">
            <div className="text-center">
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-sm font-bold text-gray-500">RANKED</span>
                <span className="text-5xl font-black text-[#0b1739]">1</span>
              </div>
              <div className="text-xs text-gray-400 tracking-wider">in RAJASTHAN STATE PRIVATE UNIVERSITIES</div>
            </div>
          </div>
          <div className="flex gap-8 text-center text-[#0b1739]">
            <div>
              <div className="text-2xl font-bold">7.2K+</div>
              <div className="text-[10px] text-gray-500 uppercase">Students</div>
            </div>
            <div>
              <div className="text-2xl font-bold">47K+</div>
              <div className="text-[10px] text-gray-500 uppercase">Alumni</div>
            </div>
            <div>
              <div className="text-2xl font-bold">50A+</div>
              <div className="text-[10px] text-gray-500 uppercase">Acres</div>
            </div>
            <div>
              <div className="text-2xl font-bold">34K</div>
              <div className="text-[10px] text-gray-500 uppercase">Placements</div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Stats Boxes */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "1.6 CR+", label: "Highest Package" },
            { value: "4000+", label: "Alumni Network" },
            { value: "500+", label: "Mentors" },
            { value: "125+", label: "Recruiters" },
          ].map((stat, idx) => (
            <div key={idx} className="bg-[#0b1739] text-white rounded-xl p-8 text-center shadow-xl border-b-4 border-yellow-500 transform hover:-translate-y-1 transition duration-300">
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-xs text-gray-300 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Top Recruiters Area */}
      <section className="bg-[#0b1739] py-16 text-center">
        <h2 className="text-white text-3xl font-bold mb-2">Top Recruiters at SGVU</h2>
        <p className="text-gray-400 text-sm mb-10 max-w-2xl mx-auto px-4">Our students are successfully placed in top reputed organizations all over the globe, scaling new heights.</p>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-5 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((i) => (
            <div key={i} className="bg-white h-20 rounded-lg flex items-center justify-center p-4">
              <div className="text-gray-400 font-bold text-sm">Logo {i}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Premium Schools */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0b1739] mb-4">Our Premium Schools</h2>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">Explore world-class academic programs offered across multiple disciplines making us the best choice for you.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              { title: "School of Engineering & Tech" },
              { title: "School of Management" },
              { title: "School of Agriculture" }
            ].map((school, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden group">
                <div className="h-48 bg-gray-200 relative">
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">Image {i + 1}</div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                    <h3 className="text-white font-bold">{school.title}</h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">Providing experiential learning and industry-driven curriculum to foster innovation and leadership among students.</p>
                  <a href="#" className="font-bold text-yellow-500 uppercase text-xs flex items-center gap-1 hover:text-blue-900 transition">Explore More <span className="text-lg">→</span></a>
                </div>
              </div>
            ))}
          </div>

          {/* Feature Points Grid */}
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Global Exposure Program", desc: "Collaborations with Top 500 Universities to provide exchange programs and study abroad opportunities." },
              { title: "Industry Aligned Curriculum", desc: "Syllabus updated annually by top industry leaders to bridge the gap between academia and corporate needs." },
              { title: "State-of-art Infrastructure", desc: "Modern classrooms, advanced laboratories, and massive library resources for holistic development." },
              { title: "100% Placement Assistance", desc: "Dedicated placement wing with extensive corporate tie-ups ensuring premium recruitment opportunities." }
            ].map((feat, i) => (
              <div key={i} className="flex gap-4 p-4 items-start">
                <div className="w-12 h-12 rounded-lg bg-blue-50 text-[#0b1739] flex items-center justify-center flex-shrink-0 border border-blue-100 font-bold text-xl">{i + 1}</div>
                <div>
                  <h4 className="font-bold text-[#0b1739] mb-1">{feat.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Success / Championing Careers */}
      <section className="bg-[#0b1739] py-16">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3 text-white">
            <h2 className="text-3xl font-bold mb-2">Student Success :</h2>
            <h3 className="text-3xl font-bold text-yellow-500 mb-6">Championing Career</h3>
            <p className="text-sm text-gray-300 leading-relaxed mb-8">Thousands of our students are actively shaping global industries. We empower them with skills, practical knowledge, and confidence to grab the best placements.</p>
            <div className="flex gap-2">
              <button className="w-10 h-10 border border-gray-600 rounded-full flex justify-center items-center hover:bg-yellow-500 hover:border-yellow-500 transition">←</button>
              <button className="w-10 h-10 border border-gray-600 rounded-full flex justify-center items-center hover:bg-yellow-500 hover:border-yellow-500 transition">→</button>
            </div>
          </div>

          <div className="lg:w-2/3 flex gap-4 overflow-hidden">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-xl shrink-0 w-64 flex flex-col shadow-2xl relative mt-8 border-4 border-[#0b1739]">
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-yellow-400 text-[#0b1739] text-[10px] font-black uppercase px-3 py-1 rounded-full whitespace-nowrap">Highest Package</div>
                <div className="h-48 bg-gray-200 border-b-4 border-yellow-500 flex items-center justify-center text-gray-500">Photo {i}</div>
                <div className="p-4 text-center">
                  <h4 className="font-bold text-[#0b1739] text-base">Student Name {i}</h4>
                  <p className="text-xs text-gray-500 mb-3">B.Tech Computer Science</p>
                  <div className="border-t border-gray-100 pt-3 flex flex-col items-center">
                    <div className="text-[10px] text-gray-400 uppercase mb-1">Placed At</div>
                    <div className="h-8 flex items-center justify-center font-bold text-gray-600 text-xs">COMPANY {i}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience The Future */}
      <section className="bg-white py-16 relative">
        <div className="max-w-6xl mx-auto px-4 text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0b1739] uppercase tracking-wide">Experience the <span className="text-yellow-500">Future</span> of Education</h2>
          <div className="w-24 h-1 bg-[#0b1739] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2 grid grid-cols-2 gap-y-8 gap-x-4">
            {[
              { num: "50+", text: "Acres Campus Area" },
              { num: "120+", text: "State of art Labs" },
              { num: "800+", text: "Expert Faculty" },
              { num: "15+", text: "Research Centers" },
              { num: "75+", text: "Global Tie-ups" },
              { num: "24/7", text: "Library Access" }
            ].map((stat, i) => (
              <div key={i} className="flex gap-4 items-center p-4 bg-gray-50 rounded-lg border border-gray-100 hover:border-yellow-500 transition">
                <div className="text-yellow-500 font-black text-2xl">{stat.num}</div>
                <div className="text-sm font-semibold text-[#0b1739] leading-tight">{stat.text}</div>
              </div>
            ))}
          </div>

          <div className="md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-80 bg-gray-200 border-8 border-gray-50">
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition shadow-lg">
                  <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-white ml-1"></div>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 rounded-lg backdrop-blur-sm shadow text-sm font-bold text-[#0b1739]">Campus Video Tour</div>
            </div>
          </div>
        </div>
      </section>

      {/* EDU-REVOLUTION Split section */}
      <section className="flex flex-col md:flex-row">
        <div className="md:w-1/2 bg-[#0b1739] p-16 lg:px-24 flex flex-col justify-center text-white">
          <div className="text-yellow-500 text-xs font-bold uppercase tracking-widest mb-4">Why Choose Us</div>
          <h2 className="text-4xl font-black mb-8 leading-tight">EDU-<br /><span className="text-yellow-500">REVOLUTION</span></h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Holistic Development
              </h3>
              <p className="text-sm text-gray-400 pl-4">We focus on overall personality enhancement alongside academic rigor.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Research Driven
              </h3>
              <p className="text-sm text-gray-400 pl-4">Fostering innovation with extensive research labs and funding.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                <span className="w-2 h-2 bg-yellow-500 rounded-full"></span> Global Perspectives
              </h3>
              <p className="text-sm text-gray-400 pl-4">International student exchange programs and global faculty interaction.</p>
            </div>
          </div>
          <button className="mt-10 border-2 border-white px-8 py-3 rounded-full font-bold w-max hover:bg-white hover:text-[#0b1739] transition text-sm">Download Brochure</button>
        </div>
        <div className="md:w-1/2 h-[500px] bg-gray-300 relative">
          <div className="absolute inset-0 flex items-center justify-center text-gray-500 font-bold text-xl">
            Classroom Image Placeholder
          </div>
        </div>
      </section>

      {/* Programs Offered */}
      <section className="bg-[#0b1739] py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-white text-3xl font-bold mb-8 uppercase"><span className="text-gray-400">PROGRAMS</span> OFFERED</h2>
          <p className="text-gray-400 text-sm mb-8 max-w-3xl">Explore a massive variety of streams spanning engineering, management, humanities, agriculture, and more to kickstart your journey.</p>

          <div className="flex flex-wrap gap-2 mb-10 border-b border-gray-700 pb-4">
            <button className="bg-yellow-500 text-[#0b1739] font-bold px-6 py-2 rounded-full text-sm">All Programs</button>
            <button className="border border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500 px-6 py-2 rounded-full text-sm transition">Undergraduate</button>
            <button className="border border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500 px-6 py-2 rounded-full text-sm transition">Postgraduate</button>
            <button className="border border-gray-600 text-gray-300 hover:border-yellow-500 hover:text-yellow-500 px-6 py-2 rounded-full text-sm transition">Doctoral</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              "Engineering", "Management", "Agriculture", "Pharmacy", "Law", "Design",
              "Education", "Sciences", "Arts & Humanities", "Commerce", "Hotel Mgmt", "Nursing"
            ].map((prog, i) => (
              <div key={i} className="bg-white rounded-lg aspect-square flex flex-col items-center justify-center p-4 text-center hover:-translate-y-2 transition duration-300 shadow cursor-pointer">
                <div className="w-12 h-12 bg-gray-100 rounded-full mb-3 flex items-center justify-center text-xs">Icon</div>
                <h4 className="font-bold text-[#0b1739] text-xs uppercase leading-tight">{prog}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impactful Research */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0b1739] uppercase max-w-2xl mx-auto leading-tight mb-12">HIGHLIGHTS OF OUR PURSUIT OF IMPACTFUL RESEARCH & GLOBAL EXCELLENCE</h2>

          <div className="flex flex-wrap justify-center gap-8 mb-16">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gray-200 border-4 border-gray-100 shadow-xl overflow-hidden mb-4 flex items-center justify-center grayscale hover:grayscale-0 transition duration-500">
                  <span className="text-gray-400 text-xs">Photo {i}</span>
                </div>
                <h4 className="font-bold text-[#0b1739] text-sm">Dr. Researcher {i}</h4>
                <p className="text-[10px] text-gray-500">Head of Dept, SGVU</p>
              </div>
            ))}
          </div>

          {/* Freeship / Scholarship banner */}
          <div className="bg-[#0b1739] rounded-2xl p-8 md:p-12 text-left flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-64 h-64 bg-yellow-500 opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="z-10 mb-6 md:mb-0">
              <h3 className="text-yellow-500 font-bold text-3xl mb-1">Freeship / Scholarship</h3>
              <div className="text-white text-4xl font-black uppercase tracking-wider mb-2">Session 2024-25</div>
              <p className="text-gray-300 text-sm max-w-lg">We strongly believe that financial constraints shouldn't be a barrier to quality education. Avail up to 100% scholarship.</p>
            </div>
            <div className="z-10 flex gap-4">
              <button className="bg-yellow-500 text-[#0b1739] font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition">Apply Now</button>
              <button className="border border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white hover:text-[#0b1739] transition">Know More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Life @ SGVU */}
      <section className="bg-gray-50 py-16 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0b1739] mb-4">Life @ SGVU Jaipur</h2>
            <p className="text-sm text-gray-500 max-w-2xl mx-auto">Experience a vibrant campus life filled with cultural fests, sports, clubs, and unforgettable memories.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 bg-gray-200 h-96 rounded-xl overflow-hidden relative group">
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 text-white">
                <h4 className="font-bold text-xl">Campus Gathering</h4>
                <p className="text-sm">Main Auditorium</p>
              </div>
              <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">Image 1 Placeholder (Large)</div>
            </div>
            <div className="md:col-span-4 flex flex-col gap-4">
              <div className="bg-gray-300 h-48 rounded-xl overflow-hidden relative group">
                <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">Image 2</div>
              </div>
              <div className="bg-gray-300 h-44 rounded-xl overflow-hidden relative group">
                <div className="w-full h-full flex items-center justify-center text-gray-500 font-bold">Image 3</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs split screen */}
      <section className="flex flex-col md:flex-row bg-[#0b1739]">
        <div className="md:w-1/3 bg-[#0d1c4a] p-12 lg:p-20 text-white flex flex-col justify-center border-r border-gray-700">
          <h3 className="text-yellow-500 font-bold uppercase tracking-widest text-xs mb-3">Any Queries?</h3>
          <h2 className="text-4xl font-black leading-tight">FREQUENTLY<br />ASKED<br />QUESTIONS</h2>
          <p className="text-gray-400 mt-6 text-sm">Find answers to common questions about admissions, fees, syllabus, and campus facilities.</p>
        </div>
        <div className="md:w-2/3 bg-white p-12 lg:p-20 flex flex-col justify-center">
          <div className="space-y-4 max-w-3xl">
            {[
              "What is the admission procedure for B.Tech programs?",
              "Are there any scholarships available for meritorious students?",
              "Does the university provide hostel accommodation?",
              "What are the placement statistics for the last academic year?"
            ].map((q, i) => (
              <div key={i} className="border border-gray-200 rounded-lg p-5 shadow-sm cursor-pointer hover:border-yellow-500 transition group">
                <div className="flex justify-between items-center text-[#0b1739] group-hover:text-yellow-600 font-bold">
                  <span>{q}</span>
                  <span className="text-xl font-bold">+</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Testimonials */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0b1739] uppercase tracking-wide">INDUSTRY <span className="text-yellow-500">TESTIMONIALS</span></h2>
            <div className="w-16 h-1 bg-[#0b1739] mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-yellow-500">
                <div className="flex text-yellow-500 mb-4 tracking-tighter">★★★★★</div>
                <p className="text-gray-600 text-sm italic mb-6 leading-relaxed">"The comprehensive curriculum and excellent faculty support at SGVU provided a solid foundation for my career in the corporate world. Highly recommended."</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full shrink-0 flex items-center justify-center text-xs">P{i}</div>
                  <div>
                    <h4 className="font-bold text-[#0b1739] text-sm">Mr. Industry Leader {i}</h4>
                    <p className="text-xs text-gray-500">CEO, Tech Company</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0b1739] text-white pt-16 border-t-[10px] border-yellow-500">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            {/* Footer Logo */}
            <div className="w-40 h-12 bg-white/10 flex items-center justify-center mb-6 font-bold text-gray-300">Logo</div>
            <p className="text-xs text-gray-400 leading-relaxed mb-6">Suresh Gyan Vihar University is a self-
financed state university located in Jaipur,
Rajasthan, India. In 2017, the university
became the first private university in
Rajasthan to be awarded an 'A' grade by
NAAC.</p>
            <div className="flex gap-4">
              {/* Social Icons Placeholder */}
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 cursor-pointer transition">f</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 cursor-pointer transition">t</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 cursor-pointer transition">in</div>
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-yellow-500 cursor-pointer transition">ig</div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-yellow-500 transition">About University</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Accreditations</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Placements</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Scholarships</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">Career</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Top Programs</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-yellow-500 transition">B.Tech Computer Science</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">MBA Dual Specialization</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">B.Sc Agriculture</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">BA LLB (Hons.)</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition">B.Pharma</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-yellow-500 mt-1">📍</span>
                Suresh Gyan Vihar University, Mahal Road, Jagatpura, Jaipur, Rajasthan 302017
              </li>
              <li className="flex items-center gap-3">
                <span className="text-yellow-500">📞</span>
                +91 12345 67890
              </li>
              <li className="flex items-center gap-3">
                <span className="text-yellow-500">✉️</span>
                admissions@mygyanvihar.com
              </li>
            </ul>
            <button className="mt-6 w-full bg-yellow-500 text-[#0b1739] font-bold py-3 rounded hover:bg-yellow-400 transition">Apply Now</button>
          </div>
        </div>

        <div className="bg-[#071029] py-4 text-center text-xs text-gray-500">
          <p>Copyright © 2024 Suresh Gyan Vihar University. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Trigger reload
