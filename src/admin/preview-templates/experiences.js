import htm from 'https://unpkg.com/htm?module';

const html = htm.bind(h);

// Preview component for top-level Experiences Page
const Experiences = createClass({
  render() {
    const entry = this.props.entry;

    return html`
      <main>
        <h1>${entry.getIn(['data', 'title'], null)}</h1>
        <p>${entry.getIn(['data', 'subtitle'], null)}</p>
        <hr/>

        ${this.props.widgetFor('body')}

        <!-- Experience List Placeholder (for illustrative purposes) -->
        <section>
          <div class="experience-grid">
            <div class="experience-card">
              <h4>
                <a class="experience-card__title" href="#">
                  <span class="experience-card__emoji">👾</span>
                  Placeholder experience
                </a>
              </h4>
              <p>This is not a real experience and is only visible in the CMS.</p>
              <p class="tag-list">
                <a class="experience-card__tag tag" href="#" rel="tag">Javascript</a>
                <a class="experience-card__tag tag" href="#" rel="tag">React</a>
              </p>
            </div>
            <div class="experience-card">
              <h4>
                <a class="experience-card__title" href="#">
                  <span class="experience-card__emoji">👾</span>
                  Another Placeholder
                </a>
              </h4>
              <p>This is the summary for the second placeholder experience.</p>
              <p class="tag-list">
                <a class="experience-card__tag tag" href="#" rel="tag">Golang</a>
                <a class="experience-card__tag tag" href="#" rel="tag">GraphQL</a>
              </p>
            </div>
          </div>
        </section>
      </main>
    `;
  },
});

export default Experiences;
