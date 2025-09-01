export default function AuthorSection() {
  return (
    <section id="author" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-8">
            About the Author
          </h2>
          <div className="bg-card p-8 md:p-12 rounded-2xl shadow-lg">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=200&h=200" 
                alt="Dr. Lakshmi Krishnan - Author" 
                className="w-48 h-48 rounded-full object-cover shadow-lg" 
                data-testid="img-author-photo"
              />
              <div className="text-center md:text-left">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
                  Dr. Lakshmi Krishnan
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  As a mother of two and a scholar of Indian literature, I created this book to bridge the gap between our rich cultural heritage and modern children's learning. Growing up, I fell in love with the Mahabharatha through my grandmother's stories, and I wanted to recreate that magic for today's kids.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  With over 15 years of experience in children's education and a PhD in Sanskrit Literature, I've dedicated my work to making our epics accessible and enjoyable for young minds while preserving their essential wisdom and values.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
