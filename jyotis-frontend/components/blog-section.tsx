import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    title: "Vastu Tips for Your Home Office",
    excerpt: "Create a harmonious work environment with these simple Vastu guidelines.",
    image: "/modern-home-office-vastu-design-interior.jpg",
    date: "May 29, 2023",
    slug: "vastu-tips-home-office",
  },
  {
    title: "The Power of Mantras in Daily Life",
    excerpt: "Discover how incorporating mantras can transform your daily routine.",
    image: "/person-meditating-chanting-mantras-spiritual.jpg",
    date: "Jun 5, 2023",
    slug: "power-of-mantras",
  },
  {
    title: "Demystifying Karma: Understanding Action and Reaction",
    excerpt: "Explore the concept of karma and its impact on our lives.",
    image: "/karma-spiritual-balance-universe-concept.jpg",
    date: "Jun 19, 2023",
    slug: "demystifying-karma",
  },
]

export function BlogSection() {
  return (
    <section id="blog" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Latest from Our Blog</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Insights on Vedic astrology, spirituality, and traditional wisdom
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Card key={post.slug} className="overflow-hidden border-0 bg-background hover:shadow-lg transition-shadow">
              <Image
                src={post.image || "/placeholder.svg"}
                alt={post.title}
                width={350}
                height={200}
                className="h-48 w-full object-cover"
              />
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground mb-2">{post.date}</p>
                <h3 className="font-semibold text-foreground mb-2 text-lg">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="text-orange-600 font-medium text-sm hover:text-orange-700">
                  Read more →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Button variant="outline" size="lg">
            View All Posts
          </Button>
        </div>
      </div>
    </section>
  )
}
