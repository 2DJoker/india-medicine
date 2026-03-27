import Link from "next/link";

export default function ChandyOommenArticlePage() {
  return (
    <main className="cv-page">
      <section className="cv-hero">
        <img src="/img/IMG-20250916-WA0104.jpg" alt="Conference visual" className="cv-hero-image" />
        <div className="cv-hero-content">
          <p>Profile Article</p>
          <h1>Chandy Oommen</h1>
          <p>Puthuppally (H), Jagathy P.O, Thiruvananthapuram</p>
          <p>
            +91 9495957272 |{" "}
            <a href="mailto:chandyoommen@gmail.com">chandyoommen@gmail.com</a>
          </p>
          <Link href="/">Back to Main Website</Link>
        </div>
      </section>

      <section className="cv-content">
        <article className="cv-block">
          <h2>Summary</h2>
          <p>
            Serves as Member of Legislative Assembly (MLA) representing Puthuppally Legislative
            Assembly Constituency in Kottayam, Kerala since September 2023. Previously served as
            Chairman of the National Outreach Cell of the Indian National Congress.
          </p>
          <p>
            Active social and political activist with leadership roles over 25 years in the Indian
            National Congress, Indian Youth Congress, and the National Students Union of India.
          </p>
          <p>
            Experienced in organizational administration at local, district, and state levels,
            including campaign coordination, volunteer management, fundraising, and mobilization for
            public benefit initiatives.
          </p>
          <p>
            Lecturer of Law at a leading New Delhi university and Advocate working with Senior
            Advocate Dr. Abhishek Manu Singhvi.
          </p>
        </article>

        <article className="cv-block">
          <h2>Areas of Expertise</h2>
          <ul>
            <li>General administration and organizational development</li>
            <li>Campaign planning and execution</li>
            <li>Public mobilization and civic outreach campaigns</li>
            <li>Program, project, and campaign management</li>
            <li>Liaison with civic and non-governmental organizations</li>
            <li>Data analytics and reporting</li>
            <li>Strategic planning and budgeting</li>
          </ul>
        </article>

        <article className="cv-block">
          <h2>Professional Experience</h2>
          <p>
            Advocate working with Senior Advocate Dr. Abhishek Manu Singhvi. Appeared before the
            Honorable Supreme Court of India in matters concerning constitutional law, election law,
            religious rights, and justice for victims of crimes.
          </p>
        </article>

        <article className="cv-block">
          <h2>Offices and Positions of Responsibility</h2>
          <ul>
            <li>Member of Legislative Assembly, Puthuppally LAC, Kerala (2023 - Present)</li>
            <li>Chairman, National Outreach Cell, Indian National Congress (2022 - 2024)</li>
            <li>President, Hindustan News Print Limited Employees Association (2011 - 2016)</li>
            <li>State Secretary, Kerala State Unit, Indian Youth Congress (2013)</li>
            <li>State Delegate, Kerala State Unit, Indian Youth Congress (2010)</li>
            <li>Organizing Committee Member, Commonwealth Games, New Delhi (2010)</li>
            <li>Treasurer, History Society and Campus Law Centre (2010)</li>
            <li>Member, National Election Committee of NSUI (2009)</li>
            <li>General Secretary, Delhi State Committee of NSUI (2007 - 2009)</li>
            <li>President, St. Stephen's College Students Union (2006)</li>
            <li>Chief Coordinator, 1st National Science Festival, St. Stephen's College (2006)</li>
            <li>Assistant Cultural Secretary, St. Stephen's College Students Union (2005)</li>
            <li>Campaigner, Indian National Congress (since 2001)</li>
          </ul>
        </article>

        <article className="cv-block">
          <h2>Key Contributions</h2>
          <ul>
            <li>
              Strategic leadership for marginalized communities including SC/ST, economically
              backward classes, women, students, and LGBTQ individuals
            </li>
            <li>Policy planning, reporting, and evaluation aligned with public benefit goals</li>
            <li>Political analysis and drafting of reports, speeches, and strategy documents</li>
            <li>Data-driven advisory on socio-economic policy priorities</li>
            <li>Organization of large campaigns, conferences, protests, and academic forums</li>
            <li>Participation and coordination in 20 election campaigns across India</li>
            <li>
              Bharat Jodo Yatra participant in a 4,000 km barefoot march across India led by Rahul
              Gandhi
            </li>
          </ul>
        </article>

        <article className="cv-block">
          <h2>Education</h2>
          <ul>
            <li>National Law University, New Delhi - LLM (Criminology and Victimology), 2018-2019</li>
            <li>London School of Economics - IR205: Islam and Politics (Grade A), 2017</li>
            <li>
              London School of Economics - IR210: Building Democracies from Conflict (Grade A-),
              2017
            </li>
            <li>
              Christ University, Bengaluru - LLM (Constitutional and Administrative Law), 2016
            </li>
            <li>Campus Law Centre, New Delhi - LLB, 2010</li>
            <li>St. Stephen's College, New Delhi - MA in History, 2012</li>
            <li>St. Stephen's College, New Delhi - BA (Hons.) in History, 2007</li>
          </ul>
        </article>
      </section>
    </main>
  );
}
