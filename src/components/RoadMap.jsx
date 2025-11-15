import { Input, Button, Card, Spin } from 'antd';
import { SearchOutlined, ArrowRightOutlined, LoadingOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';
import mermaid from 'mermaid';

const { Search } = Input;

// Initialize Mermaid
mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'sans-serif'
});

export default function RoadMap() {
  const [searchValue, setSearchValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [roadmapData, setRoadmapData] = useState(null);
  const [showSearch, setShowSearch] = useState(true);
  const [mermaidKey, setMermaidKey] = useState(0);

  // Re-render Mermaid when roadmapData changes
  useEffect(() => {
    if (roadmapData) {
      mermaid.contentLoaded();
    }
  }, [roadmapData, mermaidKey]);

  const convertToMermaid = (roadmap) => {
    let chart = 'graph TD\n';
    chart += '    classDef phaseBox fill:#667eea,stroke:#764ba2,stroke-width:2px,color:#fff\n';
    chart += '    classDef stepBox fill:#f0f9ff,stroke:#3b82f6,stroke-width:2px,color:#1e40af\n\n';
    
    roadmap.phases.forEach((phase, idx) => {
      const phaseId = `P${idx}`;
      chart += `    ${phaseId}["${phase.title}<br/>${phase.duration}"]:::phaseBox\n`;
      
      phase.steps.forEach((step, stepIdx) => {
        const stepId = `${phaseId}S${stepIdx}`;
        // Escape special characters and limit length
        const cleanStep = step.replace(/"/g, "'").substring(0, 60);
        chart += `    ${stepId}["${cleanStep}"]:::stepBox\n`;
        chart += `    ${phaseId} --> ${stepId}\n`;
      });
      
      if (idx < roadmap.phases.length - 1) {
        const lastStepIdx = phase.steps.length - 1;
        const lastStepId = `${phaseId}S${lastStepIdx}`;
        chart += `    ${lastStepId} -.-> P${idx + 1}\n`;
      }
      
      chart += '\n';
    });
    
    return chart;
  };

  const onSearch = async (value) => {
    if (!value.trim()) return;

    console.log('Searching for:', value);
    setLoading(true);
    setRoadmapData(null);

    try {
      const response = await fetch('http://127.0.0.1:8000/generate-roadmap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          goal: value.trim()
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate roadmap');
      }

      const data = await response.json();
      console.log('Roadmap data:', data);
      
      setRoadmapData(data.roadmap);
      setShowSearch(false);
      setMermaidKey(prev => prev + 1); // Force re-render
      
    } catch (error) {
      console.error('Error generating roadmap:', error);
      alert('Failed to generate roadmap. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleNewSearch = () => {
    setShowSearch(true);
    setRoadmapData(null);
    setSearchValue('');
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      backgroundColor: '#ffffff',
      padding: '40px 24px'
    }}>
      {/* Search Interface */}
      {showSearch && (
        <div style={{ 
          maxWidth: '800px', 
          width: '100%',
          textAlign: 'center',
          marginTop: '10vh'
        }}>
          <h1 style={{ 
            fontSize: '56px', 
            fontWeight: '800', 
            color: '#111827', 
            marginBottom: '20px',
            margin: '0 0 20px 0',
            lineHeight: '1.2'
          }}>
            Find Your <span style={{ color: '#2563eb' }}>Spark</span>
          </h1>

          <p style={{ 
            fontSize: '22px', 
            fontWeight: '500', 
            color: '#6b7280', 
            marginBottom: '40px',
            lineHeight: '1.6',
            margin: '0 0 40px 0'
          }}>
            Use <span style={{ 
              color: '#7c3aed', 
              fontWeight: '700' 
            }}>SparkMap AI</span> to find a roadmap to your future career
          </p>

          <div style={{ 
            display: 'flex', 
            gap: '12px',
            alignItems: 'center',
            marginBottom: '20px'
          }}>
            <Input
              size="large"
              placeholder="Enter your career goal or interest (e.g., Web Developer, Data Scientist)"
              prefix={<SearchOutlined style={{ color: '#9ca3af', fontSize: '20px' }} />}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onPressEnter={() => onSearch(searchValue)}
              disabled={loading}
              style={{
                height: '60px',
                fontSize: '16px',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
                paddingLeft: '16px'
              }}
            />
            <Button
              type="primary"
              size="large"
              icon={loading ? <LoadingOutlined /> : <ArrowRightOutlined />}
              onClick={() => onSearch(searchValue)}
              loading={loading}
              disabled={!searchValue.trim()}
              style={{
                height: '60px',
                width: '60px',
                borderRadius: '12px',
                backgroundColor: '#2563eb',
                borderColor: '#2563eb',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            />
          </div>

          <p style={{ 
            fontSize: '14px', 
            color: '#9ca3af',
            margin: '20px 0 0 0'
          }}>
            Try: "Software Engineer", "Marketing Manager", "Graphic Designer"
          </p>

          <div style={{ 
            marginTop: '40px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center'
          }}>
            <span style={{ 
              fontSize: '14px', 
              color: '#6b7280',
              fontWeight: '600' 
            }}>
              Popular searches:
            </span>
            {['Software Developer', 'Data Analyst', 'UX Designer', 'Product Manager'].map((term) => (
              <Button
                key={term}
                size="small"
                onClick={() => {
                  setSearchValue(term);
                  onSearch(term);
                }}
                disabled={loading}
                style={{
                  borderRadius: '20px',
                  border: '1px solid #e5e7eb',
                  color: '#374151',
                  fontSize: '14px'
                }}
              >
                {term}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div style={{
          marginTop: '10vh',
          textAlign: 'center'
        }}>
          <Spin size="large" />
          <p style={{
            marginTop: '20px',
            fontSize: '18px',
            color: '#6b7280'
          }}>
            Generating your personalized roadmap...
          </p>
        </div>
      )}

      {/* Roadmap Display */}
      {!showSearch && roadmapData && !loading && (
        <div style={{
          maxWidth: '1400px',
          width: '100%',
          marginTop: '40px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px'
          }}>
            <h2 style={{
              fontSize: '32px',
              fontWeight: '700',
              color: '#111827',
              margin: 0
            }}>
              {roadmapData.title}
            </h2>
            <Button
              type="default"
              onClick={handleNewSearch}
              style={{
                borderRadius: '8px',
                height: '40px'
              }}
            >
              New Search
            </Button>
          </div>

          {/* Mermaid Flowchart */}
          <Card
            style={{
              borderRadius: '12px',
              boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
              marginBottom: '40px'
            }}
          >
            <div style={{
              overflowX: 'auto',
              padding: '20px'
            }}>
              <div 
                key={mermaidKey}
                className="mermaid"
                style={{ textAlign: 'center' }}
              >
                {convertToMermaid(roadmapData)}
              </div>
            </div>
          </Card>

          {/* Detailed Phases */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}>
            {roadmapData.phases.map((phase, idx) => (
              <Card
                key={idx}
                title={
                  <div style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    margin: '-16px -16px 16px -16px',
                    padding: '16px',
                    borderRadius: '12px 12px 0 0',
                    color: 'white'
                  }}>
                    <div style={{ fontSize: '18px', fontWeight: '600' }}>
                      {phase.title}
                    </div>
                    <div style={{ fontSize: '14px', opacity: 0.9, marginTop: '4px' }}>
                      {phase.duration}
                    </div>
                  </div>
                }
                style={{
                  borderRadius: '12px',
                  overflow: 'hidden'
                }}
                bodyStyle={{ paddingTop: 0 }}
              >
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0
                }}>
                  {phase.steps.map((step, stepIdx) => (
                    <li
                      key={stepIdx}
                      style={{
                        padding: '12px',
                        marginBottom: '8px',
                        background: '#f0f9ff',
                        borderRadius: '8px',
                        borderLeft: '3px solid #3b82f6',
                        fontSize: '14px',
                        color: '#1e40af'
                      }}
                    >
                      {step}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}