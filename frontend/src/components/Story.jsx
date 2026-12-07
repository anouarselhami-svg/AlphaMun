import {useState} from 'react';
import {useLanguage} from '../i18n/LanguageContext';
export default function Story(){
 const {t,language}=useLanguage();const en=language==='en';
 const [expanded,setExpanded]=useState(false);
 const goals=en?['Academic excellence','Cultural exchange','Civic engagement','Leadership','National and regional reach','An immersive organisation','A lasting project']:['Excellence académique','Échanges culturels','Engagement citoyen','Leadership','Rayonnement national et régional','Organisation immersive','Pérennité du projet'];
 const storyText=en?{
  intro:'AlphaMUN is an annual Model United Nations conference organized under the aegis of the Alpha Pedagogical Group in Kénitra, Morocco.',
  more:' Now entering its eighth edition, AlphaMUN has grown through seven editions into a platform that brings together students from different schools to explore diplomacy, debate international issues, and find solutions to global challenges. Beyond simulating the United Nations, the conference aims to develop essential skills such as public speaking, critical thinking, negotiation, teamwork, and leadership. Over the years, AlphaMUN has created a community of young people, encouraged student engagement, and given participants the opportunity to build confidence, exchange ideas, and make their voices heard. Under this year’s theme, “Find Your Legacy,” the eighth edition continues this journey, inspiring a new generation to learn, lead, and leave their mark.',
  readMore:'Read more',
  readLess:'Read less'
 }:{
  intro:'AlphaMUN est une conférence annuelle de simulation des Nations Unies, organisée sous l’égide du Groupe Pédagogique Alpha, à Kénitra, au Maroc.',
  more:' À l’aube de sa huitième édition, AlphaMUN a grandi au fil de sept éditions pour devenir une plateforme qui réunit des élèves de différents établissements afin de découvrir la diplomatie, débattre des enjeux internationaux et trouver des solutions aux défis mondiaux. Au-delà de la simulation des Nations Unies, la conférence vise à développer des compétences essentielles telles que la prise de parole en public, l’esprit critique, la négociation, le travail d’équipe et le leadership. Au fil des années, AlphaMUN a créé une communauté de jeunes, encouragé l’engagement des élèves et offert aux participants l’occasion de gagner en confiance, d’échanger des idées et de faire entendre leur voix. Sous le thème de cette année, « Find Your Legacy », la huitième édition poursuit cette aventure et inspire une nouvelle génération à apprendre, à prendre les devants et à laisser sa marque.',
  readMore:'Lire la suite',
  readLess:'Voir moins'
 };
 return <section id="histoire" className="story section"><div><p className="eyebrow">{en?'01 / THE ALPHAMUN SPIRIT':'01 / L’ESPRIT ALPHAMUN'}</p><h2>{t('Un monde à comprendre.')}<br/>{t('Une voix à')} <em>{t('construire.')}</em></h2></div><div className="story-text"><p>{storyText.intro}{expanded&&storyText.more}</p><button type="button" className="story-more-toggle" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{expanded?storyText.readLess:storyText.readMore}</button><div className="tags">{goals.map(goal=><span key={goal}>{goal}</span>)}</div></div><div className="stats">{[[11,en?'committees':'comités'],[3,en?'debate languages':'langues de débat'],[8,en?'edition':'édition'],[9,en?'board members engaged':'membres du board engagés']].map(([number,label])=><div key={label}><b>{number}</b><span>{label}</span></div>)}</div></section>;
}
