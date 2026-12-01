import '../styles/Publications.css'
import FadeInSection from './FadeInSection'

export default function Publications() {
  const publications = [
    {
      title: 'PnP-Transformer: A Neural Pose Solver for Zero-Shot 6D Object Pose Estimation',
      authors: 'E. B. Yilmaz and Y. Genc',
      venue: 'ECCV 2026 R6D Workshop',
      link: 'https://arxiv.org/abs/2610.26096'
    },
    {
      title: 'Viewing History through the Lens of Artificial Intelligence Classification of late Ottoman and early Republican period buildings in Türkiye with Convolutional Neural Network (CNN)',
      authors: 'E. B. Yilmaz, F. Tan, C. Balcan, E. Arslanturk, S. E. Ercan, Y. S. Akgul',
      venue: 'eCAADe 2024',
      link: 'https://www.researchgate.net/publication/384724888_Viewing_History_through_the_Lens_of_Artificial_Intelligence_Classification_of_late_Ottoman_and_early_Republican_period_buildings_in_Turkiye_with_Convolutional_Neural_Network_CNN'
    }
  ]

  return (
    <section id="publications">
      <div className="section-header">
        <h2>/ publications</h2>
      </div>
      <ul className="publication-list">
        {publications.map((pub, i) => (
          <FadeInSection key={i} delay={`${i * 100}ms`}>
            <li className="publication-card">
              <a className="publication-title" href={pub.link} target="_blank" rel="noopener noreferrer">
                {pub.title}
              </a>
              <p className="authors">{pub.authors}</p>
              <span className="venue">{pub.venue}</span>
            </li>
          </FadeInSection>
        ))}
      </ul>
    </section>
  )
}