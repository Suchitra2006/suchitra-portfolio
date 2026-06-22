import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, X, ExternalLink, Calendar, Search, ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

// Import certificate WebP images from assets
import awsMlFoundations from '../assets/Certificates/AWS_Academy_Graduate__Machine_Learning_Foundations__Training_Badge_Badge20260518_31_66o9ng_page_0001.webp';
import awsMlNlp from '../assets/Certificates/AWS_Academy_Graduate__Machine_Learning_for_Natural_Language_Processing__Training_Badge_Badge20260518_32_h7cnmn_page_0001.webp';
import applyAiAnalyzeReviews from '../assets/Certificates/Apply_AI_Analyze_Customer_Reviews_certificate_suchitramanyam2006_gmail_com_f3f83a1f_66d8_4bc8_9e7f_d3cd16bf861a_page_0001.webp';
import ccnaEnterpriseSecurityAutomation from '../assets/Certificates/CCNA_Enterprise_Networking_Security_and_Automation_certificate_suchitramanyam2006_gmail_com_29b2565b_abe3_4276_9e36_9004c598e185_page_0001.webp';
import ccnaIntroNetworks from '../assets/Certificates/CCNA_Introduction_to_Networks_certificate_suchitramanyam2006_gmail_com_38064fc1_ffb4_4d02_912b_b6e154f60213_page_0001.webp';
import ccnaSwitchingRoutingWireless from '../assets/Certificates/CCNA_Switching_Routing_and_Wireless_Essentials_certificate_suchitramanyam2006_gmail_com_03600133_b83c_427e_8ac6_495db9f69919_page_0001.webp';
import edxALevel from '../assets/Certificates/EDX_A_level.webp';
import exploringNetworkingCisco from '../assets/Certificates/Exploring_Networking_with_Cisco_Packet_Tracer_certificate_suchitramanyam2006_gmail_com_108d87d8_693e_4b14_a4c4_86ef4b3844d4_page_0001.webp';
import gettingStartedCisco from '../assets/Certificates/Getting_Started_with_Cisco_Packet_Tracer_certificate_suchitramanyam2006_gmail_com_24398708_fbba_470a_890b_bac264a61310_page_0001.webp';
import introDataScience from '../assets/Certificates/Introduction_to_Data_Science_certificate_suchitramanyam2006_gmail_com_cb28c6d2_2c96_42f3_85e6_920a845e2118_page_0001.webp';
import introModernAI from '../assets/Certificates/Introduction_to_Modern_AI_certificate_suchitramanyam2006_gmail_com_2c9961ad_0655_4d8a_8ac6_e8e00ddda646_page_0001.webp';
import introCybersecurity from '../assets/Certificates/Introduction_to_cybersecurity.webp';
import juniorCybersecurityUpdate from '../assets/Certificates/JuniorCybersecurityAnalystUpdate20260529_32_q3ifqu_page_0001.webp';
import juniorCybersecurityCareer from '../assets/Certificates/Junior_Cybersecurity_Analyst_Career_Path_certificate_suchitramanyam2006_gmail_com_eec7ce50_a433_4af9_925b_ea181679e75d_page_0001.webp';
import leanSixSigma from '../assets/Certificates/Lean_Six_Sigma_White_Belt.webp';
import servicenowWelcome from '../assets/Certificates/Micro_Certification__Welcome_to_ServiceNow_page_0001.webp';
import pythonEssentials1 from '../assets/Certificates/Python_Essentials_1_certificate_suchitramanyam2006_gmail_com_ea32dfe8_fe60_412c_b24c_2e6c9a4ee74e_page_0001.webp';
import pythonEssentials2 from '../assets/Certificates/Python_Essentials_2_certificate_suchitramanyam2006_gmail_com_08eea33d_32f9_4bcb_a539_28027a03eb26_page_0001.webp';
import servicenowCsa from '../assets/Certificates/ServiceNow_Certified_System_Administrator_CSA_page_0001.webp';
import salesforceInternship from '../assets/Certificates/salesforce.webp';
import tcsIonCareerEdge from '../assets/Certificates/Suchitra_Manyam_4846684_page_0001.webp';
import servicenowCAD from '../assets/Certificates/ServiceNow Certified Application Developer (CAD)_page-0001.jpg';



export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(1); // 1 = right, -1 = left

  const categories = [
    { id: 'all', label: 'All Credentials' },
    { id: 'servicenow', label: 'ServiceNow' },
    { id: 'networking', label: 'Cisco & Networking' },
    { id: 'cybersecurity', label: 'Cybersecurity' },
    { id: 'ai-cloud', label: 'AI & Cloud' },
    { id: 'programming', label: 'Programming & Core' }
  ];

  const certifications = [
    {
      id: 'ServiceNow_Certified_System_Administrator_CSA_page_0001',
      title: 'ServiceNow Certified System Administrator (CSA)',
      issuer: 'ServiceNow',
      year: '2026',
      category: 'servicenow',
      image: servicenowCsa,
      desc: 'Configuring, administering, database schema design, system scripting, flow designer automation, and maintenance of ServiceNow instances.'
    },
    {
      id: 'salesforce_virtual_internship',
      title: 'Salesforce Developer With Agentblazer Champion Program (Virtual Internship)',
      issuer: 'SmartBridge & Salesforce',
      year: '2025',
      category: 'programming',
      image: salesforceInternship,
      desc: 'Completed an 8-week virtual internship program covering Salesforce Fundamentals, Org Setup, Data/Security Management, Apex development, and Lightning Web Components (LWC).'
    },
    {
      id: 'AWS_Academy_Graduate__Machine_Learning_Foundations__Training_Badge_Badge20260518_31_66o9ng_page_0001',
      title: 'AWS Academy Graduate - Machine Learning Foundations',
      issuer: 'AWS Academy',
      year: '2026',
      category: 'ai-cloud',
      image: awsMlFoundations,
      desc: 'Foundational machine learning concepts, data preparation, model training, and deploying ML models using Amazon SageMaker.'
    },
    {
      id: 'AWS_Academy_Graduate__Machine_Learning_for_Natural_Language_Processing__Training_Badge_Badge20260518_32_h7cnmn_page_0001',
      title: 'AWS Academy Graduate - Machine Learning for Natural Language Processing',
      issuer: 'AWS Academy',
      year: '2026',
      category: 'ai-cloud',
      image: awsMlNlp,
      desc: 'Building and deploying natural language processing models, text classification, named entity recognition, and sequence-to-sequence tasks on AWS.'
    },
    {
      id: 'Apply_AI_Analyze_Customer_Reviews_certificate_suchitramanyam2006_gmail_com_f3f83a1f_66d8_4bc8_9e7f_d3cd16bf861a_page_0001',
      title: 'Apply AI - Analyze Customer Reviews',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'ai-cloud',
      image: applyAiAnalyzeReviews,
      desc: 'Utilizing machine learning and sentiment analysis classifiers to process customer feedback pipelines.'
    },
    {
      id: 'CCNA_Enterprise_Networking_Security_and_Automation_certificate_suchitramanyam2006_gmail_com_29b2565b_abe3_4276_9e36_9004c598e185_page_0001',
      title: 'CCNA: Enterprise Networking, Security, & Automation',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'networking',
      image: ccnaEnterpriseSecurityAutomation,
      desc: 'Enterprise routing protocols, WAN configurations, network security mechanisms (ACLs, VPNs), and software-defined networking.'
    },
    {
      id: 'CCNA_Introduction_to_Networks_certificate_suchitramanyam2006_gmail_com_38064fc1_ffb4_4d02_912b_b6e154f60213_page_0001',
      title: 'CCNA: Introduction to Networks',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'networking',
      image: ccnaIntroNetworks,
      desc: 'Foundational network architecture, IP subnets, Ethernet protocol, switch and router command line configurations.'
    },
    {
      id: 'CCNA_Switching_Routing_and_Wireless_Essentials_certificate_suchitramanyam2006_gmail_com_03600133_b83c_427e_8ac6_495db9f69919_page_0001',
      title: 'CCNA: Switching, Routing, & Wireless Essentials',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'networking',
      image: ccnaSwitchingRoutingWireless,
      desc: 'VLANs, inter-VLAN routing, redundant routing protocols (STP, EtherChannel), DHCP, and wireless LAN security (WLAN).'
    },
    {
      id: 'EDX_A_level',
      title: 'ImperialX ALFM003 Course Completion',
      issuer: 'Imperial College London / edX',
      year: '2024',
      category: 'programming',
      image: edxALevel,
      desc: 'Completed academic coursework via edX in mathematical, logical, or scientific topics.'
    },
    {
      id: 'Exploring_Networking_with_Cisco_Packet_Tracer_certificate_suchitramanyam2006_gmail_com_108d87d8_693e_4b14_a4c4_86ef4b3844d4_page_0001',
      title: 'Exploring Networking with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'networking',
      image: exploringNetworkingCisco,
      desc: 'Simulating small and medium business network topologies, verifying routing paths, and analyzing packet flow.'
    },
    {
      id: 'Getting_Started_with_Cisco_Packet_Tracer_certificate_suchitramanyam2006_gmail_com_24398708_fbba_470a_890b_bac264a61310_page_0001',
      title: 'Getting Started with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'networking',
      image: gettingStartedCisco,
      desc: 'Introduction to simulated network components, workspace tools, and basic network cabling within Cisco Packet Tracer.'
    },
    {
      id: 'Introduction_to_Data_Science_certificate_suchitramanyam2006_gmail_com_cb28c6d2_2c96_42f3_85e6_920a845e2118_page_0001',
      title: 'Introduction to Data Science',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'ai-cloud',
      image: introDataScience,
      desc: 'Data science project lifecycle, data collection pipelines, basic statistical modeling, and data visualization.'
    },
    {
      id: 'Introduction_to_Modern_AI_certificate_suchitramanyam2006_gmail_com_2c9961ad_0655_4d8a_8ac6_e8e00ddda646_page_0001',
      title: 'Introduction to Modern AI',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'ai-cloud',
      image: introModernAI,
      desc: 'Overview of modern AI paradigms, machine learning models, and practical applications in automation.'
    },
    {
      id: 'Introduction_to_cybersecurity',
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'cybersecurity',
      image: introCybersecurity,
      desc: 'Information security fundamentals, global threat landscape, defense patterns, basic cryptography, and incident response.'
    },
    {
      id: 'JuniorCybersecurityAnalystUpdate20260529_32_q3ifqu_page_0001',
      title: 'Junior Cybersecurity Analyst Completion Badge',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'cybersecurity',
      image: juniorCybersecurityUpdate,
      desc: 'Advanced credential in network defense, endpoint security, log analysis, threat intelligence, and security operations.'
    },
    {
      id: 'Junior_Cybersecurity_Analyst_Career_Path_certificate_suchitramanyam2006_gmail_com_eec7ce50_a433_4af9_925b_ea181679e75d_page_0001',
      title: 'Junior Cybersecurity Analyst Career Path',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      category: 'cybersecurity',
      image: juniorCybersecurityCareer,
      desc: 'Completed training pathway covering network defense, endpoint security, log analysis, threat intelligence, and security operations.'
    },
    {
      id: 'Lean_Six_Sigma_White_Belt',
      title: 'Lean Six Sigma White Belt',
      issuer: 'The Council for Six Sigma Certification',
      year: '2024',
      category: 'programming',
      image: leanSixSigma,
      desc: 'Foundations of Lean Six Sigma (DMAIC), waste minimization, and quality assurance framework basics.'
    },
    {
      id: 'Micro_Certification__Welcome_to_ServiceNow_page_0001',
      title: 'Micro-Certification - Welcome to ServiceNow',
      issuer: 'ServiceNow',
      year: '2026',
      category: 'servicenow',
      image: servicenowWelcome,
      desc: 'Introduction to the ServiceNow platform, user interface navigation, lists, forms, and general capabilities of ServiceNow solutions.'
    },
    {
      id: 'Python_Essentials_1_certificate_suchitramanyam2006_gmail_com_ea32dfe8_fe60_412c_b24c_2e6c9a4ee74e_page_0001',
      title: 'Python Essentials 1',
      issuer: 'Cisco / Python Institute',
      year: '2026',
      category: 'programming',
      image: pythonEssentials1,
      desc: 'Fundamental computer programming concepts, variables, conditions, loops, collections, and functions using Python.'
    },
    {
      id: 'Python_Essentials_2_certificate_suchitramanyam2006_gmail_com_08eea33d_32f9_4bcb_a539_28027a03eb26_page_0001',
      title: 'Python Essentials 2',
      issuer: 'Cisco / Python Institute',
      year: '2026',
      category: 'programming',
      image: pythonEssentials2,
      desc: 'Object-Oriented Programming (OOP) in Python, generators, file processing, modules, and package compilation.'
    },
    {
      id: 'Suchitra_Manyam_4846684_page_0001',
      title: 'TCS iON Career Edge - Young Professional',
      issuer: 'TCS iON',
      year: '2025',
      category: 'programming',
      image: tcsIonCareerEdge,
      desc: 'Development of essential soft skills, business communication, professional writing, IT foundational concepts, and presentation skills.'
    },
    {
      id: 'ServiceNow_Certified_Application_Developer_CAD',
      title: 'ServiceNow Certified Application Developer (CAD)',
      issuer: 'ServiceNow',
      year: '2026',
      category: 'servicenow',
      image: servicenowCAD,
      desc: 'Validated expertise in developing custom ServiceNow applications, creating tables, business rules, client scripts, UI policies, application security, and Flow Designer automation.'
    }
    ];

  // Filtered certifications based on category and search query
  const filteredCertifications = certifications.filter((cert) => {
    const matchesCategory = activeCategory === 'all' || cert.category === activeCategory;
    const matchesSearch = cert.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          cert.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Reset index when category or search changes
  useEffect(() => {
    setActiveIndex(0);
  }, [activeCategory, searchQuery]);

  // Slideshow auto-play timing
  useEffect(() => {
    if (!isPlaying || filteredCertifications.length <= 1) return;

    const interval = setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev === filteredCertifications.length - 1 ? 0 : prev + 1));
    }, 5500); // Transition every 5.5 seconds

    return () => clearInterval(interval);
  }, [isPlaying, filteredCertifications.length]);

  const handlePrev = () => {
    if (filteredCertifications.length <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? filteredCertifications.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (filteredCertifications.length <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev === filteredCertifications.length - 1 ? 0 : prev + 1));
  };

  const currentCert = filteredCertifications[activeIndex];

  // Animation variants for horizontal sliding
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1]
      }
    })
  };

  return (
    <section 
      id="certifications" 
      className="relative min-h-screen bg-gradient-to-b from-forest to-forest-deep py-24 px-6 md:px-12 flex flex-col items-center justify-start overflow-hidden"
    >
      
      {/* Editorial Giant Background Word */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-5 z-0">
        <h1 className="text-[20vw] font-serif text-cream font-bold">
          EXHIBIT
        </h1>
      </div>

      {/* Glow Spots */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] glow-spot-2 pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full blur-[140px] glow-spot-1 pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto w-full relative z-20">
        
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-mustard font-bold mb-4 block">
            05 // Credentials Archive
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-cream tracking-tight leading-tight">
            Accredited Certifications.
          </h2>
          <p className="font-sans text-sm md:text-base text-cream/60 max-w-xl mt-4 font-light mx-auto leading-relaxed">
            An auto-playing slideshow featuring direct image previews of verified specializations in Cloud, Networking, and ServiceNow configurations.
          </p>
        </div>

        {/* Filter and Search Bar Container */}
        <div className="w-full flex flex-col md:flex-row gap-4 items-center justify-between border-b border-cream/10 pb-8 mb-12">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center md:justify-start gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setActiveIndex(0);
                }}
                className={`px-4 py-2 rounded-full font-sans text-xs uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-mustard border-mustard text-forest-deep font-semibold shadow-lg shadow-mustard/10'
                    : 'bg-forest-deep/40 border-cream/10 text-cream/70 hover:text-cream hover:border-mustard/30'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Field */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-cream/40">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search credentials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-forest-deep/40 border border-cream/10 text-cream font-sans text-xs tracking-wider placeholder-cream/40 focus:outline-none focus:border-mustard/50 transition-colors"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-cream/40 hover:text-cream cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Slideshow Display */}
        {filteredCertifications.length === 0 ? (
          <div className="text-center py-20 text-cream/40 font-sans text-sm tracking-wider">
            No certifications found matching your filters.
          </div>
        ) : (
          <div 
            className="w-full flex flex-col items-center"
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
          >
            {/* Slide Box Container */}
            <div className="relative w-full min-h-[400px] md:min-h-[480px] bg-forest-deep/40 backdrop-blur-md border border-cream/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 flex items-center">
              
              {/* Decorative Double Borders (Diploma Style) */}
              <div className="absolute inset-2 border border-dashed border-mustard/10 rounded-2xl pointer-events-none" />
              <div className="absolute inset-3 border-2 border-double border-mustard/20 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 paper-texture opacity-[0.02] pointer-events-none rounded-3xl" />

              <AnimatePresence mode="wait" custom={direction}>
                {currentCert && (
                  <motion.div
                    key={currentCert.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="w-full flex flex-col md:flex-row items-center gap-8 md:gap-12 relative z-10"
                  >
                    
                    {/* Left Panel: Direct Certificate Image Preview */}
                    <div 
                      onClick={() => setSelectedCert(currentCert)}
                      className="w-full md:w-7/12 flex items-center justify-center p-3 bg-forest-dark/40 border border-cream/10 rounded-2xl relative group/img overflow-hidden cursor-zoom-in shadow-inner transition-transform duration-500 hover:scale-[1.005]"
                    >
                      <img 
                        src={currentCert.image} 
                        alt={currentCert.title} 
                        className="w-full h-auto max-h-[260px] md:max-h-[350px] object-contain rounded-lg shadow-lg group-hover/img:scale-[1.01] transition-transform duration-500" 
                      />
                      <div className="absolute inset-0 bg-forest-deep/10 group-hover/img:bg-transparent transition-colors duration-500 pointer-events-none" />
                      <div className="absolute bottom-4 right-4 bg-forest-deep/85 backdrop-blur px-3.5 py-1.5 rounded-full border border-cream/10 text-cream text-[10px] tracking-wider uppercase font-sans opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center gap-1.5 shadow-lg shadow-black/35 pointer-events-none">
                        Click to Inspect <ExternalLink className="w-3.5 h-3.5 text-mustard" />
                      </div>
                    </div>

                    {/* Right Panel: Credential Details */}
                    <div className="w-full md:w-5/12 flex flex-col justify-between self-stretch py-2">
                      <div className="space-y-4 text-center md:text-left">
                        
                        {/* Header details */}
                        <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-b border-cream/10 pb-4">
                          <div>
                            <span className="font-sans text-[9px] tracking-widest text-mustard font-bold uppercase block">
                              {categories.find(c => c.id === currentCert.category)?.label || 'Credential'}
                            </span>
                            <span className="font-sans text-[9px] tracking-widest text-cream/40 uppercase block mt-0.5 flex items-center justify-center md:justify-start gap-1">
                              <Calendar className="w-2.5 h-2.5" /> Class of {currentCert.year}
                            </span>
                          </div>
                          <div className="bg-mustard/15 border border-mustard/20 text-mustard text-[8px] tracking-widest px-2.5 py-0.5 rounded font-sans uppercase flex items-center gap-1.5 select-none font-semibold">
                            <CheckCircle className="w-2.5 h-2.5" /> Verified
                          </div>
                        </div>

                        {/* Title & Description */}
                        <div>
                          <span className="font-serif italic text-[9px] text-cream/40 tracking-wide block">
                            This is to certify that Suchitra Manyam completed
                          </span>
                          <h3 className="font-serif text-lg md:text-2xl font-bold text-cream mt-1 leading-snug">
                            {currentCert.title}
                          </h3>
                        </div>

                        <div>
                          <span className="font-sans text-[8px] tracking-widest text-cream/35 uppercase block mb-1">
                            Authorized Syllabus & Skills
                          </span>
                          <p className="font-sans text-xs text-cream/70 font-light leading-relaxed">
                            "{currentCert.desc}"
                          </p>
                        </div>

                      </div>

                      {/* Footer: Signature box & Wax seal */}
                      <div className="flex justify-between items-end border-t border-cream/5 pt-4 mt-6">
                        {/* Signature */}
                        <div className="flex flex-col">
                          <div className="w-28 border-b border-cream/20 h-4 relative flex items-end justify-center pb-0.5">
                            <span className="font-serif italic text-[9px] text-mustard/60 select-none">
                              {currentCert.issuer.replace(' Academy', '').replace('.AI', '')}
                            </span>
                          </div>
                          <span className="font-sans text-[6px] tracking-wider text-cream/40 uppercase mt-0.5">
                            Authorized Issuer
                          </span>
                        </div>

                        {/* Gold Seal */}
                        <div className="relative w-10 h-10 flex items-center justify-center select-none shadow-lg rounded-full">
                          <svg className="absolute w-full h-full overflow-visible" viewBox="0 0 100 100" style={{ pointerEvents: 'none' }}>
                            <path d="M 38 45 L 28 82 L 40 76 L 46 45 Z" fill="#B86A42" opacity="0.9" />
                            <path d="M 52 45 L 62 82 L 50 76 L 46 45 Z" fill="#9c522d" opacity="0.9" />
                          </svg>
                          <div className="absolute w-8 h-8 rounded-full bg-gradient-to-br from-mustard via-[#e5b73b] to-amber-700 border border-mustard/40 shadow flex items-center justify-center transform rotate-12">
                            <div className="w-6 h-6 rounded-full border border-dashed border-cream/40 flex items-center justify-center">
                              <span className="font-serif text-[5px] text-cream font-bold tracking-widest">SUCHI</span>
                            </div>
                          </div>
                        </div>
                      </div>

                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Slider Navigation & AutoPlay Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between w-full max-w-lg mt-6 px-4 gap-4 z-30">
              
              {/* Previous Button */}
              <button 
                onClick={handlePrev}
                aria-label="Previous Certification"
                className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/60 hover:text-mustard hover:border-mustard/30 transition-all duration-300 active:scale-95 bg-forest-deep/20 hover:bg-forest-deep/50 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Slider Dots & Play/Pause */}
              <div className="flex items-center gap-4">
                
                {/* Play/Pause Button */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  aria-label={isPlaying ? 'Pause Auto Slideshow' : 'Play Auto Slideshow'}
                  className="p-2.5 rounded-full border border-cream/10 text-cream/60 hover:text-mustard hover:border-mustard/30 transition-all duration-300 active:scale-95 bg-forest-deep/20 hover:bg-forest-deep/50 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>

                {/* Dots indicator */}
                <div className="flex gap-1.5 max-w-[200px] overflow-x-auto py-1 px-2 scrollbar-none">
                  {filteredCertifications.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setDirection(i > activeIndex ? 1 : -1);
                        setActiveIndex(i);
                      }}
                      aria-label={`Go to certification ${i + 1}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer shrink-0 ${
                        activeIndex === i 
                          ? 'w-6 bg-mustard' 
                          : 'w-1.5 bg-cream/20 hover:bg-cream/40'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Next Button */}
              <button 
                onClick={handleNext}
                aria-label="Next Certification"
                className="w-10 h-10 rounded-full border border-cream/10 flex items-center justify-center text-cream/60 hover:text-mustard hover:border-mustard/30 transition-all duration-300 active:scale-95 bg-forest-deep/20 hover:bg-forest-deep/50 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Hint and AutoPlay Notification */}
            <div className="text-center font-sans text-[8px] tracking-[0.2em] text-cream/35 uppercase mt-3 flex items-center gap-1.5">
              <span>✦ Hover slide to pause</span>
              <span>·</span>
              <span>Click image to view high-resolution certificate ✦</span>
            </div>

          </div>
        )}

        {/* Global Lightbox Preview Modal */}
        <AnimatePresence>
          {selectedCert && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 z-50 bg-forest-dark/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="relative bg-forest-deep border border-cream/15 rounded-3xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl cursor-default"
              >
                
                {/* Close Button */}
                <button
                  onClick={() => setSelectedCert(null)}
                  className="absolute top-4 right-4 z-30 p-2 rounded-full bg-forest-dark/80 hover:bg-mustard hover:text-forest-deep border border-cream/10 text-cream transition-colors cursor-pointer"
                  aria-label="Close Preview"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Left Side: High resolution Certificate Image */}
                <div className="md:w-3/5 bg-forest-dark flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-cream/10 relative min-h-[300px]">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-md"
                  />
                  <div className="absolute inset-0 paper-texture opacity-[0.02] pointer-events-none" />
                </div>

                {/* Right Side: Credential Metadata */}
                <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <span className="font-sans text-[10px] tracking-widest text-mustard font-bold uppercase bg-mustard/10 px-2.5 py-1 rounded border border-mustard/20 inline-block mb-3">
                        {categories.find(c => c.id === selectedCert.category)?.label || 'Credential'}
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl font-bold text-cream leading-tight">
                        {selectedCert.title}
                      </h3>
                    </div>

                    <div className="space-y-2 border-y border-cream/10 py-4 font-sans text-xs">
                      <div className="flex justify-between">
                        <span className="text-cream/40 uppercase tracking-wider">Issuer:</span>
                        <span className="text-cream font-medium">{selectedCert.issuer}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-cream/40 uppercase tracking-wider">Issued:</span>
                        <span className="text-cream font-medium">Class of {selectedCert.year}</span>
                      </div>
                    </div>

                    <div>
                      <span className="font-sans text-[10px] tracking-widest text-cream/40 uppercase block mb-1">
                        Syllabus & Core Skills Covered
                      </span>
                      <p className="font-sans text-xs text-cream/70 leading-relaxed font-light">
                        {selectedCert.desc}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a
                      href={selectedCert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full text-center px-4 py-2.5 bg-mustard text-forest-deep text-xs uppercase font-semibold tracking-widest rounded-full transition-all hover:bg-mustard/90 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      Open Image <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => setSelectedCert(null)}
                      className="w-full px-4 py-2.5 border border-cream/20 hover:border-cream/40 text-cream text-xs uppercase tracking-widest rounded-full transition-colors cursor-pointer"
                    >
                      Back to Gallery
                    </button>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
