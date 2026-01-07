import { useState, useEffect } from 'react';
import styled from 'styled-components';
import './members.css';

export default function Members() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedMember, setSelectedMember] = useState(null);

  // Members Data
  const members = [
    // HOD
    {
      id: 1,
      name: "Dr. [HOD Name]",
      role: "Head of Department",
      department: "AI & Data Science",
      type: "hod",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
      color: "255, 50, 50",
      bio: "Leading the Department of AI & Data Science with vision and expertise.",
      details: "As the Head of Department, overseeing all academic and research activities in Artificial Intelligence and Data Science. Committed to fostering innovation and excellence in AI education."
    },

    // Staff Advisors
    {
      id: 2,
      name: "Akshaya ",
      role: "Staff Advisor",
      department: "AI & Data Science",
      type: "advisor",
      image: "",
      color: "142, 249, 252",
      bio: "Guiding and mentoring the Intellina team with dedication and wisdom.",
      details: "Faculty advisor providing strategic direction and support to Intellina initiatives. Committed to nurturing student talent and fostering innovation in AI and Data Science."
    },
    {
      id: 3,
      name: "Sudha ",
      role: "Staff Advisor",
      department: "AI & Data Science",
      type: "advisor",
      image: "",
      color: "142, 252, 204",
      bio: "Supporting Intellina's mission with expertise and enthusiasm.",
      details: "Faculty advisor dedicated to empowering students through technical and non-technical programs. Passionate about advancing AI education and research."
    },

    // Intellina Coordinators
    {
      id: 4,
      name: "Coordinator 1",
      role: "Event Coordinator",
      department: "AI & Data Science",
      type: "coordinator",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      color: "142, 252, 157",
      bio: "Leading event planning and execution for Intellina symposium.",
      details: "Responsible for coordinating all technical and non-technical events, ensuring smooth operations and exceptional participant experience."
    },
    {
      id: 5,
      name: "Coordinator 2",
      role: "Technical Coordinator",
      department: "AI & Data Science",
      type: "coordinator",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
      color: "215, 252, 142",
      bio: "Managing technical competitions and workshops at Intellina.",
      details: "Overseeing technical challenges, hackathons, and coding competitions. Ensuring high-quality technical content and fair judging."
    },
    {
      id: 6,
      name: "Coordinator 3",
      role: "Marketing Coordinator",
      department: "AI & Data Science",
      type: "coordinator",
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop",
      color: "252, 252, 142",
      bio: "Promoting Intellina and engaging with participants across platforms.",
      details: "Managing social media, outreach, and promotional campaigns. Building Intellina's brand and attracting top talent from institutions nationwide."
    },
    {
      id: 7,
      name: "Coordinator 4",
      role: "Operations Coordinator",
      department: "AI & Data Science",
      type: "coordinator",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      color: "252, 208, 142",
      bio: "Ensuring seamless logistics and operations for all Intellina events.",
      details: "Coordinating venue management, participant registration, resource allocation, and day-to-day operations to ensure a world-class symposium experience."
    },

    // Association Members
    {
      id: 8,
      name: "Member 1",
      role: "Design Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=400&h=400&fit=crop",
      color: "252, 142, 142",
      bio: "Creating stunning visuals and designs for Intellina branding.",
      details: "Part of the creative team responsible for posters, social media graphics, website design, and overall visual identity of Intellina."
    },
    {
      id: 9,
      name: "Member 2",
      role: "Content Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
      color: "252, 142, 239",
      bio: "Crafting engaging content for Intellina's digital presence.",
      details: "Creating compelling content for social media, website, event descriptions, and promotional materials to effectively communicate Intellina's vision."
    },
    {
      id: 10,
      name: "Member 3",
      role: "Technical Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=400&fit=crop",
      color: "204, 142, 252",
      bio: "Developing and maintaining Intellina's technical infrastructure.",
      details: "Building and managing the Intellina website, registration portals, and technical support systems for events and competitions."
    },
    {
      id: 11,
      name: "Member 4",
      role: "Sponsorship Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
      color: "142, 202, 252",
      bio: "Securing partnerships and sponsorships for Intellina events.",
      details: "Reaching out to companies and organizations for sponsorship opportunities, managing sponsor relations, and ensuring mutually beneficial partnerships."
    },
    {
      id: 12,
      name: "Member 5",
      role: "Hospitality Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
      color: "255, 180, 100",
      bio: "Ensuring exceptional hospitality for all Intellina participants.",
      details: "Managing participant reception, accommodation arrangements, refreshments, and creating a welcoming environment for all attendees."
    },
    {
      id: 13,
      name: "Member 6",
      role: "Documentation Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1509909756405-be0199881695?w=400&h=400&fit=crop",
      color: "180, 142, 252",
      bio: "Capturing and documenting Intellina moments and achievements.",
      details: "Responsible for photography, videography, and maintaining records of all Intellina events for future reference and promotional use."
    },
    {
      id: 14,
      name: "Member 7",
      role: "Registration Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=400&fit=crop",
      color: "252, 180, 180",
      bio: "Managing participant registrations and event enrollment.",
      details: "Handling online registrations, participant queries, team formations, and maintaining accurate records of all registered participants."
    },
    {
      id: 15,
      name: "Member 8",
      role: "Social Media Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&h=400&fit=crop",
      color: "142, 255, 180",
      bio: "Amplifying Intellina's reach through strategic social media.",
      details: "Managing Instagram, Twitter, LinkedIn, and other platforms to engage audiences, share updates, and create buzz around Intellina events."
    },
    {
      id: 16,
      name: "Member 9",
      role: "Event Support Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop",
      color: "255, 220, 142",
      bio: "Providing on-ground support during all Intellina activities.",
      details: "Assisting with event setup, participant support, troubleshooting, and ensuring smooth execution of all planned activities during the symposium."
    },
    {
      id: 17,
      name: "Member 10",
      role: "Outreach Team",
      department: "AI & Data Science",
      type: "member",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop",
      color: "200, 150, 255",
      bio: "Connecting with colleges and institutions for Intellina participation.",
      details: "Reaching out to educational institutions, student communities, and tech clubs to promote Intellina and encourage participation from diverse backgrounds."
    }
  ];

  // Filter members based on active filter
  const filteredMembers = members.filter(member =>
    activeFilter === 'all' || member.type === activeFilter
  );

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedMember) {
        setSelectedMember(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedMember]);

  return (
    <div className="members-page">
      {/* Scanlines Effect */}
      <div className="scanlines"></div>

      {/* Header */}
      <header>
        <h1 className="page-title">INTELLINA TEAM</h1>
        <p className="subtitle">AI & Data Science Department</p>
      </header>

      {/* Main Container */}
      <div className="container">
        {/* 3D Card Carousel */}
        <CarouselWrapper>
          <div className="carousel-container">
            <div className="inner" style={{ '--quantity': filteredMembers.length }}>
              {filteredMembers.map((member, index) => (
                <div
                  key={member.id}
                  className="card"
                  style={{
                    '--index': index,
                    '--color-card': member.color
                  }}
                  onClick={() => setSelectedMember(member)}
                >
                  <div className="card-content">
                    <img src={member.image} alt={member.name} className="card-image" />
                    <div className="card-overlay">
                      <h3 className="card-name">{member.name}</h3>
                      <p className="card-role">{member.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CarouselWrapper>

        {/* Timeline Navigation */}
        <TimelineNav>
          <div className="timeline-container">
            {/* Top Title */}
            <div className="timeline-title">INTELLINA STRUCTURE</div>

            {/* Timeline Items */}
            <div className="timeline-items">
              {/* All Members */}
              <div
                className={`timeline-item ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                <div className="item-label">ALL MEMBERS</div>
                <div className="item-date">17 Members</div>
              </div>

              {/* HOD */}
              <div
                className={`timeline-item ${activeFilter === 'hod' ? 'active' : ''}`}
                onClick={() => setActiveFilter('hod')}
              >
                <div className="item-label">HEAD OF DEPARTMENT</div>
                <div className="item-date">Leadership</div>
              </div>

              {/* Staff Advisors */}
              <div
                className={`timeline-item ${activeFilter === 'advisor' ? 'active' : ''}`}
                onClick={() => setActiveFilter('advisor')}
              >
                <div className="item-label">STAFF ADVISORS</div>
                <div className="item-date">Faculty Guidance</div>
              </div>

              {/* Coordinators */}
              <div
                className={`timeline-item ${activeFilter === 'coordinator' ? 'active' : ''}`}
                onClick={() => setActiveFilter('coordinator')}
              >
                <div className="item-label">COORDINATORS</div>
                <div className="item-date">Event Management</div>
              </div>

              {/* Association Members */}
              <div
                className={`timeline-item ${activeFilter === 'member' ? 'active' : ''}`}
                onClick={() => setActiveFilter('member')}
              >
                <div className="item-label">ASSOCIATION MEMBERS</div>
                <div className="item-date">Team Support</div>
              </div>
            </div>

            {/* Connecting Line */}
            <div className="timeline-line"></div>
          </div>
        </TimelineNav>

        {/* Members Grid - Traditional View */}
        <div className="members-grid" id="membersGrid">
          {filteredMembers.map(member => (
            <div
              key={member.id}
              className="member-card"
              onClick={() => setSelectedMember(member)}
            >
              <div className="member-image">
                <img src={member.image} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="member-info">
                <h3 className="member-name">{member.name}</h3>
                <p className="member-role">{member.role}</p>
                <p className="member-bio">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedMember && (
        <div
          className="modal active"
          onClick={(e) => {
            if (e.target.classList.contains('modal')) {
              setSelectedMember(null);
            }
          }}
        >
          <div className="modal-content">
            <button
              className="close-btn"
              onClick={() => setSelectedMember(null)}
            >
              ×
            </button>
            <h2 className="modal-header">{selectedMember.name}</h2>
            <div className="modal-body">
              <p><strong>Role:</strong> {selectedMember.role}</p>
              <p><strong>Department:</strong> {selectedMember.department}</p>
              <p>{selectedMember.details}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Timeline Navigation Styled Component
const TimelineNav = styled.div`
  margin: 60px 0;
  padding: 40px 20px;
  background: radial-gradient(ellipse at center, rgba(26, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.9) 70%);
  border-top: 2px solid #ff0000;
  border-bottom: 2px solid #ff0000;
  position: relative;

  .timeline-container {
    max-width: 1200px;
    margin: 0 auto;
    position: relative;
  }

  .timeline-title {
    text-align: center;
    font-size: 2rem;
    color: #ff0000;
    text-shadow: 
      0 0 10px #ff0000,
      0 0 20px #ff0000,
      0 0 30px #ff0000;
    font-family: 'Courier New', monospace;
    letter-spacing: 8px;
    font-weight: bold;
    margin-bottom: 50px;
    animation: flicker 4s infinite alternate;
  }

  .timeline-items {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    position: relative;
    z-index: 2;
    gap: 20px;
    flex-wrap: wrap;
  }

  .timeline-item {
    flex: 1;
    min-width: 150px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    padding: 20px 10px;
  }

  .timeline-item::before {
    content: '';
    position: absolute;
    top: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 30px;
    background: #ff0000;
    box-shadow: 0 0 10px #ff0000;
  }

  .timeline-item::after {
    content: '';
    position: absolute;
    top: 30px;
    left: 50%;
    transform: translateX(-50%);
    width: 12px;
    height: 12px;
    background: #ff0000;
    border-radius: 50%;
    box-shadow: 0 0 15px #ff0000, 0 0 30px #ff0000;
    transition: all 0.3s ease;
  }

  .timeline-item.active::after,
  .timeline-item:hover::after {
    width: 18px;
    height: 18px;
    box-shadow: 0 0 20px #ff0000, 0 0 40px #ff0000, 0 0 60px #ff0000;
  }

  .item-label {
    margin-top: 50px;
    font-size: 0.9rem;
    color: #ff6666;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: 'Courier New', monospace;
    font-weight: bold;
    margin-bottom: 10px;
    transition: all 0.3s ease;
  }

  .timeline-item.active .item-label,
  .timeline-item:hover .item-label {
    color: #ff0000;
    text-shadow: 0 0 10px #ff0000;
    transform: scale(1.1);
  }

  .item-date {
    font-size: 0.75rem;
    color: #999;
    font-family: 'Courier New', monospace;
    letter-spacing: 1px;
    transition: all 0.3s ease;
  }

  .timeline-item.active .item-date,
  .timeline-item:hover .item-date {
    color: #ff6666;
  }

  .timeline-line {
    position: absolute;
    top: 90px;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(
      to right,
      transparent 0%,
      #ff0000 5%,
      #ff0000 95%,
      transparent 100%
    );
    box-shadow: 0 0 10px #ff0000;
    z-index: 1;
  }

  @media (max-width: 1024px) {
    .timeline-title {
      font-size: 1.5rem;
      letter-spacing: 4px;
    }

    .item-label {
      font-size: 0.75rem;
    }

    .item-date {
      font-size: 0.65rem;
    }
  }

  @media (max-width: 768px) {
    .timeline-items {
      flex-direction: column;
      align-items: center;
    }

    .timeline-item {
      width: 100%;
      max-width: 300px;
    }

    .timeline-item::before {
      left: 0;
      transform: translateX(0);
      width: 30px;
      height: 2px;
    }

    .timeline-item::after {
      left: 30px;
      top: 50%;
      transform: translateY(-50%);
    }

    .item-label {
      margin-top: 0;
      margin-left: 50px;
      text-align: left;
    }

    .item-date {
      margin-left: 50px;
      text-align: left;
    }

    .timeline-line {
      top: 0;
      left: 42px;
      right: auto;
      width: 2px;
      height: 100%;
      background: linear-gradient(
        to bottom,
        transparent 0%,
        #ff0000 5%,
        #ff0000 95%,
        transparent 100%
      );
    }
  }
`;

// 3D Carousel Styled Component
const CarouselWrapper = styled.div`
  .carousel-container {
    width: 100%;
    height: 500px;
    position: relative;
    text-align: center;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    margin: 60px 0;
  }

  .inner {
    --w: 180px;
    --h: 280px;
    --translateZ: calc((var(--w) + var(--h)) + 100px);
    --rotateX: -10deg;
    --perspective: 2000px;
    position: absolute;
    width: var(--w);
    height: var(--h);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 2;
    transform-style: preserve-3d;
    animation: rotating 25s linear infinite;
  }

  @keyframes rotating {
    from {
      transform: translate(-50%, -50%) perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(0);
    }
    to {
      transform: translate(-50%, -50%) perspective(var(--perspective)) rotateX(var(--rotateX)) rotateY(1turn);
    }
  }

  .card {
    position: absolute;
    border: 3px solid rgba(var(--color-card), 1);
    border-radius: 15px;
    overflow: hidden;
    inset: 0;
    transform: rotateY(calc((360deg / var(--quantity)) * var(--index)))
      translateZ(var(--translateZ));
    cursor: pointer;
    transition: all 0.3s ease;
    background: rgba(10, 0, 0, 0.95);
    box-shadow: 0 0 30px rgba(var(--color-card), 0.5);
  }

  .card:hover {
    border-color: #ff0000;
    box-shadow: 0 0 50px rgba(255, 0, 0, 0.8);
    transform: rotateY(calc((360deg / var(--quantity)) * var(--index)))
      translateZ(calc(var(--translateZ) + 30px));
  }

  .card-content {
    width: 100%;
    height: 100%;
    position: relative;
    overflow: hidden;
  }

  .card-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    filter: brightness(0.8) contrast(1.1);
    transition: all 0.3s ease;
  }

  .card:hover .card-image {
    filter: brightness(1) contrast(1.2);
    transform: scale(1.05);
  }

  .card-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(
      to top,
      rgba(0, 0, 0, 0.95) 0%,
      rgba(0, 0, 0, 0.85) 40%,
      rgba(0, 0, 0, 0.6) 70%,
      transparent 100%
    );
    padding: 20px 15px 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;
  }

  .card:hover .card-overlay {
    background: linear-gradient(
      to top,
      rgba(var(--color-card), 0.3) 0%,
      rgba(0, 0, 0, 0.9) 40%,
      rgba(0, 0, 0, 0.7) 70%,
      transparent 100%
    );
  }

  .card-overlay::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      rgba(0, 0, 0, 0.3) 0px,
      transparent 1px,
      transparent 2px,
      rgba(0, 0, 0, 0.3) 3px
    );
    pointer-events: none;
    opacity: 0.2;
  }

  .card-name {
    font-size: 1.1rem;
    color: #ff0000;
    text-shadow: 
      0 0 10px #ff0000,
      0 2px 4px rgba(0, 0, 0, 0.8);
    letter-spacing: 2px;
    font-weight: bold;
    text-align: center;
    font-family: 'Courier New', monospace;
    z-index: 1;
    margin: 0;
  }

  .card-role {
    font-size: 0.8rem;
    color: rgba(var(--color-card), 1);
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: center;
    font-family: 'Courier New', monospace;
    text-shadow: 
      0 0 5px rgba(var(--color-card), 0.8),
      0 2px 4px rgba(0, 0, 0, 0.8);
    z-index: 1;
    margin: 0;
  }

  @media (max-width: 768px) {
    .carousel-container {
      height: 400px;
    }

    .inner {
      --w: 140px;
      --h: 220px;
      --translateZ: calc((var(--w) + var(--h)) + 50px);
    }

    .card-name {
      font-size: 0.95rem;
    }

    .card-role {
      font-size: 0.7rem;
    }
  }
`;