import React, { useState } from 'react';
import './ProfileCard.css';

function ProfileCard({ profile }) {
    // State เดิม
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [viewCount, setViewCount] = useState(0);
    const [favoriteHobbies, setFavoriteHobbies] = useState([]);
    const [showContactForm, setShowContactForm] = useState(false);
    
    // --- State ใหม่สำหรับจัดการข้อความในฟอร์ม ---
    const [message, setMessage] = useState('');

    const getInitials = (name) => {
        return name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase();
    };

    const toggleTheme = () => setIsDarkMode(prevMode => !prevMode);

    const handleCardClick = () => {
        if (!showContactForm) {
             setViewCount(prevCount => prevCount + 1);
        }
    };
    
    const toggleFavoriteHobby = (hobby) => {
        setFavoriteHobbies(prevFavorites => 
            prevFavorites.includes(hobby)
                ? prevFavorites.filter(item => item !== hobby)
                : [...prevFavorites, hobby]
        );
    };

    const handleContactClick = () => setShowContactForm(true);
    
    const handleSkillClick = (skill) => alert(`${profile.name} มีความเชี่ยวชาญใน ${skill}!`);

    // --- Action ใหม่สำหรับปุ่ม 'ส่ง' ---
    const handleSendMessage = () => {
        if (message.trim() === '') {
            alert('กรุณาพิมพ์ข้อความก่อนส่ง');
            return;
        }
        // แสดงข้อความที่ส่ง
        alert(`ข้อความถูกส่งถึง ${profile.name}:\n\n"${message}"`);
        // Reset state และปิดฟอร์ม
        setMessage('');
        setShowContactForm(false);
    };

    const cardClassName = `profile-card ${isDarkMode ? 'dark-mode' : ''}`;

    return (
        <div className={cardClassName} onClick={handleCardClick}>
            {/* ... โค้ดส่วนบนยังคงเหมือนเดิม ... */}
            <div className="view-counter">👁️ Views: {viewCount}</div>
            <button className="theme-toggle" onClick={toggleTheme}>{isDarkMode ? '☀️' : '🌙'}</button>
            <div className="profile-header">
                <div className="profile-avatar">{getInitials(profile.name)}</div>
                <h1 className="profile-name">{profile.name}</h1>
                <div className="student-id">{profile.studentId}</div>
            </div>
            <div className="profile-info">
                <div className="info-item"><div className="info-label">สาขา</div><div className="info-value">{profile.major}</div></div>
                <div className="info-item"><div className="info-label">ชั้นปี</div><div className="info-value">{profile.year}</div></div>
                <div className="info-item"><div className="info-label">อายุ</div><div className="info-value">{profile.age} ปี</div></div>
                <div className="info-item"><div className="info-label">เกรด</div><div className="info-value">{profile.gpa.toFixed(2)}{profile.gpa >= 3.5 && ' 🌟'}</div></div>
            </div>
            <div className="profile-section">
                <h3>🏆 Achievements</h3>
                <div className="achievements">
                    {profile.gpa >= 3.5 && <span className="achievement-badge">🌟 เกียรตินิยม</span>}
                    {profile.skills.length >= 5 && <span className="achievement-badge">💪 Multi-skilled</span>}
                    {profile.hobbies.includes("เขียนโค้ด") && <span className="achievement-badge">💻 Code Lover</span>}
                </div>
            </div>
            <div className="profile-section">
                <h3>🎯 งานอดิเรก (คลิกเพื่อเลือก 💖)</h3>
                <ul className="hobbies-list">
                    {profile.hobbies.map((hobby, index) => (
                        <li key={index} className={`hobby-item ${favoriteHobbies.includes(hobby) ? 'favorite' : ''}`} onClick={(e) => { e.stopPropagation(); toggleFavoriteHobby(hobby); }}>
                            {hobby} {favoriteHobbies.includes(hobby) && '💖'}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="profile-section">
                <h3>💻 ทักษะ</h3>
                <div className="skills">
                    {profile.skills.map((skill, index) => <div key={index} className="skill-tag" onClick={() => handleSkillClick(skill)}>{skill}</div>)}
                </div>
            </div>
            {profile.socialLinks && profile.socialLinks.length > 0 && (
                <div className="profile-section">
                    <h3>🌐 Social Media</h3>
                    <div className="social-links">
                        {profile.socialLinks.map((link, index) => <a key={index} href={link.url} target="_blank" rel="noopener noreferrer" className="social-link">{link.platform}</a>)}
                    </div>
                </div>
            )}

            {/* --- ส่วนฟอร์มติดต่อที่อัปเดตแล้ว --- */}
            {!showContactForm ? (
                <button className="contact-button" onClick={handleContactClick}>
                    📧 ติดต่อ {profile.name}
                </button>
            ) : (
                <div className="contact-form">
                    <h4>ส่งข้อความถึง {profile.name}</h4>
                    <textarea 
                        placeholder="ข้อความของคุณ..." 
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    ></textarea>
                    <div className="form-actions">
                        {/* ปุ่มส่งมี onClick action แล้ว */}
                        <button className="form-button send" onClick={handleSendMessage}>ส่ง</button>
                        <button className="form-button" onClick={() => setShowContactForm(false)}>ปิด</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ProfileCard;