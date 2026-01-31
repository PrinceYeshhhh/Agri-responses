import { BookOpen, Users, Award } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-[#F9FBE7]/30">
      {/* Header */}
      <div className="bg-primary py-20 text-white">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">About The Project</h1>
          <p className="text-primary-foreground/80 text-xl max-w-2xl leading-relaxed">
            Bridging the gap between agricultural research and field application using data science.
          </p>
        </div>
      </div>

      <div className="container-custom -mt-12 relative z-10 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <InfoCard 
            icon={<BookOpen className="h-6 w-6" />}
            title="The Problem"
            content="Farmers lose significant yield due to delayed diagnosis of diseases and pests. Traditional extension services are often understaffed and cannot respond to every query in real-time."
          />
          <InfoCard 
            icon={<Users className="h-6 w-6" />}
            title="The Data"
            content="Our system is built upon a massive dataset of real farmer queries and expert responses collected from agricultural helplines over the last 5 years."
          />
          <InfoCard 
            icon={<Award className="h-6 w-6" />}
            title="The Solution"
            content="By automating the retrieval of similar past queries, we provide instant, validated solutions that have worked for other farmers in similar contexts."
          />
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 border border-border shadow-sm">
          <h2 className="text-3xl font-bold font-heading mb-8 text-primary">Academic Context</h2>
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p>
              This project represents a significant step forward in <strong>ICT in Agriculture</strong>. 
              While many solutions focus on sensor data (IoT), Agri Response focuses on the 
              unstructured text data that represents the vast majority of agricultural knowledge exchange.
            </p>
            <p className="mt-4">
              We utilize a hybrid approach combining keyword-based information retrieval with 
              semantic understanding to handle the diverse dialects and terminology used by farmers.
            </p>
            
            <h3 className="text-foreground mt-8 mb-4 text-xl font-bold">Key Objectives:</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>Reduce response time from days to seconds.</li>
              <li>Standardize advice quality across regions.</li>
              <li>Create a digital knowledge repository accessible 24/7.</li>
              <li>Provide decision support for agricultural extension officers.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, title, content }: { icon: React.ReactNode, title: string, content: string }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-primary">
      <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center text-primary mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed text-sm">
        {content}
      </p>
    </div>
  );
}
