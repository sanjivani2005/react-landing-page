import React from 'react';

const ReviewAndMap = () => {
  return (
    <div style={styles.container}>
      <section style={styles.reviewSection}>
        <h2 style={styles.title}>What some of our diners say</h2>
        <blockquote style={styles.quote}>
          “ Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam, sint. ”
        </blockquote>
        <div style={styles.stars}>{'★'.repeat(5)}</div>
        <p style={styles.reviewer}>- Bára Müllerová</p>

        <div style={styles.dots}>
          <span style={styles.dot}></span>
          <span style={styles.dot}></span>
          <span style={{ ...styles.dot, backgroundColor: '#555' }}></span>
        </div>
      </section>

      <section style={styles.mapSection}>
        <h2 style={styles.title}>On the map</h2>
        <div style={styles.mapWrapper}>
          <iframe
            title="location-map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19842492.22729763!2d-30.9823433!3d20.9983957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bdb05cdd0b8bd9%3A0x6f9b0be149f2f2c9!2sWorld!5e0!3m2!1sen!2sin!4v1688286343952!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={styles.iframe}
          ></iframe>
        </div>
      </section>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '40px 20px',
    textAlign: 'center',
    backgroundColor: '#fff',
  },
  reviewSection: {
    marginBottom: '40px',
  },
  title: {
    color: '#b30000',
    fontSize: '26px',
    marginBottom: '20px',
  },
  quote: {
    fontStyle: 'italic',
    color: '#333',
    fontSize: '18px',
    margin: '0 auto 10px',
    maxWidth: '600px',
  },
  stars: {
    color: '#ffcc00',
    fontSize: '24px',
    margin: '10px 0',
  },
  reviewer: {
    fontWeight: 'bold',
    color: '#444',
  },
  dots: {
    marginTop: '15px',
  },
  dot: {
    height: '12px',
    width: '12px',
    margin: '0 5px',
    backgroundColor: '#bbb',
    borderRadius: '50%',
    display: 'inline-block',
  },
  mapSection: {
    marginTop: '40px',
  },
  mapWrapper: {
    position: 'relative',
    paddingBottom: '56.25%', // 16:9 ratio
    height: 0,
    overflow: 'hidden',
    maxWidth: '600px',
    margin: '0 auto',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  iframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '95%',
    border: 0,
    borderRadius: '10px',
  },
};

export default ReviewAndMap;
