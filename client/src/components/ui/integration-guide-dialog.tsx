import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Smartphone, BarChart, Monitor, CheckCircle, AlertCircle, Info } from "lucide-react";

export interface IntegrationGuideData {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  overview: string;
  prerequisites: string[];
  steps: {
    title: string;
    description: string;
    code?: string;
    language?: string;
  }[];
  codeExamples: {
    title: string;
    language: string;
    code: string;
    description: string;
  }[];
  tips: string[];
  troubleshooting: {
    issue: string;
    solution: string;
  }[];
}

interface IntegrationGuideDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  guide: IntegrationGuideData | null;
}

export function IntegrationGuideDialog({ open, onOpenChange, guide }: IntegrationGuideDialogProps) {
  if (!guide) return null;

  const getIcon = (title: string) => {
    if (title.includes("Fleet Management")) return <Database className="h-5 w-5" />;
    if (title.includes("Mobile")) return <Smartphone className="h-5 w-5" />;
    if (title.includes("Business Intelligence")) return <BarChart className="h-5 w-5" />;
    if (title.includes("Dashboard")) return <Monitor className="h-5 w-5" />;
    return <Code className="h-5 w-5" />;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            {getIcon(guide.title)}
            {guide.title}
          </DialogTitle>
          <DialogDescription>
            {guide.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-blue-500" />
                Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-4">{guide.overview}</p>
              <div className="flex flex-wrap gap-2">
                {guide.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Tabs defaultValue="implementation" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="implementation">Implementation</TabsTrigger>
              <TabsTrigger value="code-examples">Code Examples</TabsTrigger>
              <TabsTrigger value="tips">Best Practices</TabsTrigger>
              <TabsTrigger value="troubleshooting">Troubleshooting</TabsTrigger>
            </TabsList>

            <TabsContent value="implementation" className="space-y-6">
              {/* Prerequisites */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Prerequisites</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {guide.prerequisites.map((prereq, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{prereq}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Implementation Steps */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Implementation Steps</h3>
                {guide.steps.map((step, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-base flex items-center gap-2">
                        <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
                          {index + 1}
                        </span>
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 mb-4">{step.description}</p>
                      {step.code && (
                        <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs text-gray-400">{step.language}</span>
                          </div>
                          <pre><code>{step.code}</code></pre>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="code-examples" className="space-y-4">
              {guide.codeExamples.map((example, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-base">{example.title}</CardTitle>
                    <p className="text-sm text-gray-600">{example.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-gray-400">{example.language}</span>
                      </div>
                      <pre><code>{example.code}</code></pre>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="tips" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Best Practices & Tips</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {guide.tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="troubleshooting" className="space-y-4">
              {guide.troubleshooting.map((item, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-orange-500" />
                      {item.issue}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700">{item.solution}</p>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}