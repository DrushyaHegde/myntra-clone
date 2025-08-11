const InfoSection = () => {
  return (
    <main className="info container">
      <div className="info-content">
        <h1>HOUSE OF KURTHIS</h1>
        <p>Woven Design Round Neck Three-Quarter Sleeves Chanderi Cotton Kurtha Set</p>

        <div className="info-btn">
          <button>Buy Now</button>
          <button className="secondary-btn">Add To Bag</button>
        </div>
      </div>

      <div className="info-image-section">
        <div className="info-image">
          <img src="/images/kurthi.png" alt="kurthi-picture" />
        </div>

        <div className="shopping">
          <p>Also available On</p>
          <div className="icons">
            <img src="/images/nyka.png" alt="nyka-logo" style={{ width: '50px' }} />
            <img src="/images/ajio.png" alt="ajio-logo" style={{ width: '50px' }} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default InfoSection;
