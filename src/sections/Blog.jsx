import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import blog1Img from '../assets/images/blog-1.webp';
import blog2Img from '../assets/images/blog-2.webp';
import blog3Img from '../assets/images/blog-3.webp';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';

const BLOG_POSTS = [
  {
    id: 1,
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'What is SMM Panel? Why SMM Panels are important in 2024?',
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    fullText:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) streamlines campaign delivery across Instagram, Facebook, YouTube, TikTok, and more from one unified wholesale dashboard.",
    image: blog1Img,
  },
  {
    id: 2,
    category: 'Marketing',
    date: 'Sunday, 08 Mar 2026',
    title: 'Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from',
    excerpt:
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...',
    fullText:
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments, drip-feed delivery paired with regional targeting helps content gain natural momentum.',
    image: blog2Img,
  },
  {
    id: 3,
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh',
    excerpt:
      'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...',
    fullText:
      'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! With instant local deposits via bKash, Nagad, Rocket, and Upay, Bangladeshi brands and resellers can scale Facebook engagement effortlessly.',
    image: blog3Img,
  },
];

export default function Blog({ onOpenModal }) {
  return (
    <section id="blog" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="container-main relative z-10">
        <SectionHeader
          badge="Our Blogs"
          title={
            <>
              Recently Posted <span className="text-[#ff7a2a]">Blog</span>
            </>
          }
          subtitle="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
        />

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group flex flex-col"
            >
              <div className="relative overflow-hidden rounded-[16px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-3.5 right-3.5 rounded-full bg-white px-3.5 py-1 text-[11.5px] font-semibold text-[#ff7a2a] shadow-md">
                  {post.category}
                </span>
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <span className="text-[12px] font-medium text-[#ff7a2a]">{post.date}</span>
                <h3 className="mt-2 text-[17px] font-bold leading-snug text-white transition-colors group-hover:text-[#ff7a2a]">
                  {post.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[13px] leading-[1.65] text-white/65">
                  {post.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => onOpenModal({ type: 'blog', post })}
                  className="mt-4 inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[#ff7a2a] transition hover:text-[#ffa265] cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            icon={ArrowUpRight}
            iconPosition="right"
            onClick={() => onOpenModal({ type: 'blog', post: BLOG_POSTS[0] })}
          >
            View Our All Blog Post
          </Button>
        </div>
      </div>
    </section>
  );
}
