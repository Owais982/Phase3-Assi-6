import React from 'react';
import { motion } from 'framer-motion';
import './Card.css';

const Card = ({ 
  title, 
  description, 
  caption, 
  image, 
  tag,
  avatar,
  children,
  footer,
  className = '',
  onClick
}) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={onClick ? { y: -4, boxShadow: "var(--shadow-md)" } : {}}
      className={`horizon-card ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {image && (
        <div className="card-media">
          <img src={image} alt={title} />
          {tag && <span className="card-tag">{tag}</span>}
        </div>
      )}
      <div className="card-body">
        <header className="card-header">
          {caption && <span className="card-caption">{caption}</span>}
          <h3 className="card-title">{title}</h3>
        </header>
        {description && <p className="card-description">{description}</p>}
        <div className="card-main-content">
          {children}
        </div>
      </div>
      {(footer || avatar) && (
        <footer className="card-footer">
          {avatar && (
            <div className="card-author">
              <img src={avatar} alt="author" className="avatar" />
              <div className="author-info">
                <span className="author-name">Team Member</span>
                <span className="author-role">Verified Contributor</span>
              </div>
            </div>
          )}
          <div className="card-footer-actions">
            {footer}
          </div>
        </footer>
      )}
    </motion.div>
  );
};

export default Card;
