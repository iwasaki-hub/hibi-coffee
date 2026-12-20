export function Story() {
  return (
    <section id="story" className="wrap lists">
      <img src="/shop.png" loading="lazy" alt="陽の差し込む窓際のカウンター席" />
      <div>
        <h2>Our story</h2>
        <h3>いつもの道に、コーヒーの香り。</h3>
        <p>清澄白河の路地にある、小さな自家焙煎店です。朝の一杯には、ナッツのような香ばしさとやわらかな甘みが残る「日々のブレンド」を。</p>
        <p>窓辺のカウンターで、焼きたてのクロワッサンと一緒にどうぞ。</p>
      </div>
    </section>
  )
}

export default function About() {
  return <><title>私たちについて | Hibi Coffee</title><Story /></>
}
