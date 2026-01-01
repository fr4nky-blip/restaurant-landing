function Contact() {
  return (
    <section className="contact" id="contact">
      <h2>Find Us</h2>

      <p>
        MG Road, Bengaluru, Karnataka  
        <br />
        <small>(Sample location used for demonstration purposes)</small>
      </p>

      <div className="map-container">
        <iframe
          title="restaurant-location"
          src="https://www.google.com/maps?q=MG+Road+Bangalore&output=embed"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  )
}

export default Contact
