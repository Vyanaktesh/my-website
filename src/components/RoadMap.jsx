import { Input, Button } from 'antd';
import { SearchOutlined, ArrowRightOutlined } from '@ant-design/icons';
import { useState } from 'react';

const { Search } = Input;

export default function RoadMap() {
  const [searchValue, setSearchValue] = useState('');

  const onSearch = (value) => {
    console.log('Searching for:', value);
    // Add your search logic here
  };

  return (
    <div style={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#ffffff',
      padding: '40px 24px'
    }}>
      {/* Main Content Container */}
      <div style={{ 
        maxWidth: '800px', 
        width: '100%',
        textAlign: 'center'
      }}>
        {/* Heading */}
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

        {/* Subheading */}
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

        {/* Search Bar */}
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
            icon={<ArrowRightOutlined />}
            onClick={() => onSearch(searchValue)}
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

        {/* Helper Text */}
        <p style={{ 
          fontSize: '14px', 
          color: '#9ca3af',
          margin: '20px 0 0 0'
        }}>
          Try: "Software Engineer", "Marketing Manager", "Graphic Designer"
        </p>

        {/* Optional: Popular Searches */}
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
    </div>
  );
}