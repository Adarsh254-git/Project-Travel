import BlogSingle from "../components/BlogSingle";
import HeroSection from "../components/HeroSection";
import image1 from "../Images/single_blog_1.png.webp";
const Blog = () => {
  return (
    <>
      <div class="container">
        <div class="row">
          <div class="col-12">
            <HeroSection
              cname="hero-section-blog"
              heading="Blog"
              paragraph="Pixel perfect design with awesome contents"
            ></HeroSection>
          </div>
        </div>
      </div>
      <BlogSingle image={image1}></BlogSingle>
    </>
  );
};
export default Blog;
