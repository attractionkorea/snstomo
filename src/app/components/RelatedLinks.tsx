import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface RelatedLink {
  to: string;
  title: string;
  description: string;
}

interface RelatedLinksProps {
  links: RelatedLink[];
  title?: string;
  className?: string;
}

export default function RelatedLinks({ links, title = "関連情報", className = "" }: RelatedLinksProps) {
  return (
    <section className={`py-16 bg-gradient-to-b from-white to-gray-50 ${className}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {links.map((link) => (
            <Link 
              key={link.to}
              to={link.to} 
              className="group p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-500"
            >
              <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-blue-600 transition-colors">
                {link.title}
              </h3>
              <p className="text-gray-600 mb-4">
                {link.description}
              </p>
              <span className="text-blue-600 flex items-center gap-2 font-medium">
                詳しく見る <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
          >
            <ArrowRight className="w-4 h-4 rotate-180" />
            ホームページに戻る
          </Link>
        </div>
      </div>
    </section>
  );
}
