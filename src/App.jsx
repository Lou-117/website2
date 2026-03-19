import React, { useState, useRef } from 'react';

// --- 模拟设计预设数据 ---
// 在真实项目中，这些预设将包含复杂的 CSS 类或 styled-components 样式。
const DESIGN_PRESETS = {
  minimal: {
    name: 'Minimalist Grid (极简网格)',
    description: '干净、理性的现代主义风格',
    previewColor: '#f4f4f4',
  },
  overlap: {
    name: 'Fluid Overlap (流体层叠)',
    description: '新锐、实验性的错位排版',
    previewColor: '#ffdede',
  },
  editorial: {
    name: 'Editorial Spread (社论画报)',
    description: '杂志感的视觉冲击力',
    previewColor: '#e0f7fa',
  },
};

function App() {
  const [title, setTitle] = useState("新锐设计浪潮");
  const [content, setContent] = useState("探索数字时代的视觉新语言，将理性逻辑与感性叙事完美融合。");
  const [images, setImages] = useState([]);
  const [selectedPreset, setSelectedPreset] = useState('minimal');
  const fileInputRef = useRef(null);

  // 模拟图片上传
  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files);
    if (files.length === 0) return;

    // 为每个文件创建一个临时预览 URL
    const newImages = files.map(file => ({
      id: Date.now() + Math.random(),
      url: URL.createObjectURL(file),
      name: file.name,
    }));
    
    setImages(prev => [...prev, ...newImages].slice(0, 4)); // 限制最多 4 张
  };

  const triggerUpload = () => {
    fileInputRef.current.click();
  };

  return (
    <div style={styles.container}>
      {/* --- 左侧控制面板 --- */}
      <aside style={styles.sidebar}>
        <header style={styles.sidebarHeader}>
          <h1 style={styles.brand}>SmartLayout AI</h1>
          <p style={styles.tagline}>你的智能设计副驾</p>
        </header>

        <section style={styles.inputSection}>
          <label style={styles.label}>1. 输入内容</label>
          <input 
            type="text" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            placeholder="输入标题..." 
            style={styles.inputTitle}
          />
          <textarea 
            value={content} 
            onChange={e => setContent(e.target.value)} 
            placeholder="输入正文内容..." 
            style={styles.inputTextarea}
          />
        </section>

        <section style={styles.inputSection}>
          <label style={styles.label}>2. 上传素材 (最多4张)</label>
          <div style={styles.imageUploadGrid}>
            {images.map(img => (
              <img key={img.id} src={img.url} alt="upload" style={styles.imageThumb} />
            ))}
            {images.length < 4 && (
              <button onClick={triggerUpload} style={styles.uploadBtn}>+</button>
            )}
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              style={{ display: 'none' }} 
            />
          </div>
        </section>

        <section style={styles.inputSection}>
          <label style={styles.label}>3. 选择设计预设</label>
          <div style={styles.presetList}>
            {Object.keys(DESIGN_PRESETS).map(key => (
              <button 
                key={key}
                onClick={() => setSelectedPreset(key)}
                style={{
                  ...styles.presetBtn,
                  backgroundColor: DESIGN_PRESETS[key].previewColor,
                  borderColor: selectedPreset === key ? '#000' : 'transparent',
                }}
              >
                <div style={styles.presetName}>{DESIGN_PRESETS[key].name}</div>
                <div style={styles.presetDesc}>{DESIGN_PRESETS[key].description}</div>
              </button>
            ))}
          </div>
        </section>
      </aside>

      {/* --- 右侧动态预览区域 --- */}
      <main style={styles.previewCanvas}>
        {/* 这里动态应用不同的排版样式 */}
        <div style={layoutStyles[selectedPreset].canvas}>
          
          {/* 标题 */}
          <h1 style={layoutStyles[selectedPreset].title}>{title}</h1>
          
          {/* 图片组 */}
          <div style={layoutStyles[selectedPreset].imageGroup}>
            {images.length > 0 ? images.map((img, index) => (
              <img 
                key={img.id} 
                src={img.url} 
                alt="layout" 
                style={layoutStyles[selectedPreset].image(index)}
              />
            )) : (
              <div style={styles.imagePlaceholder}>上传图片后查看效果</div>
            )}
          </div>

          {/* 正文 */}
          <p style={layoutStyles[selectedPreset].content}>{content}</p>
          
          {/* 设计点缀 - 模拟新锐网站的装饰元素 */}
          <div style={layoutStyles[selectedPreset].decor}>[ Layout ID: {selectedPreset.toUpperCase()} / Smart Gen ]</div>
        </div>
      </main>
    </div>
  );
}


// ==========================================
// --- 核心：不同预设的 CSS 布局逻辑 ---
// ==========================================
// 模拟真实项目中的 CSS Grid/Flexbox 动态样式
const layoutStyles = {
  // 1. 极简网格 - 干净、理性
  minimal: {
    canvas: { display: 'flex', flexDirection: 'column', gap: '20px', padding: '40px', background: '#fff' },
    title: { fontSize: '48px', fontWeight: '800', margin: '0', textTransform: 'uppercase', color: '#000' },
    imageGroup: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' },
    image: (index) => ({ width: '100%', height: '200px', objectFit: 'cover' }),
    content: { fontSize: '16px', lineHeight: '1.8', color: '#333', maxWidth: '600px' },
    decor: { display: 'none' }, // 极简无需装饰
  },

  // 2. 流体层叠 - 错位、实验性 (最像你提到的“新锐设计网站”)
  overlap: {
    canvas: { position: 'relative', height: '100%', padding: '40px', background: '#111', color: '#fff' },
    title: { 
      fontSize: '64px', fontWeight: '900', margin: '0 0 40px 0', 
      position: 'relative', zIndex: 3, mixBlendMode: 'difference' 
    },
    imageGroup: { position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 },
    image: (index) => ({ 
      position: 'absolute', 
      width: index === 0 ? '60%' : '40%', 
      height: index === 0 ? '60%' : '50%',
      objectFit: 'cover',
      filter: 'contrast(120%) grayscale(100%)', // 模拟现代滤镜
      opacity: 0.8,
      top: index === 0 ? '10%' : '40%',
      left: index === 1 ? '50%' : '5%',
      zIndex: index === 1 ? 2 : 1,
    }),
    content: { 
      fontSize: '20px', lineHeight: '1.6', color: '#ccc', 
      position: 'absolute', bottom: '40px', right: '40px', maxWidth: '400px', zIndex: 3 
    },
    decor: { position: 'absolute', top: '20px', right: '20px', color: '#ff4444', fontFamily: 'monospace', zIndex: 3 },
  },

  // 3. 社论画报 - 杂志感、视觉冲击
  editorial: {
    canvas: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', padding: '0', background: '#fff' },
    title: { 
      gridColumn: '1 / -1', fontSize: '100px', fontWeight: '900', margin: '0', 
      padding: '40px', background: '#e0f7fa', color: '#006064', 
      borderBottom: '5px solid #000', lineHeight: '0.9' 
    },
    imageGroup: { display: 'flex', flexDirection: 'column', gap: '2px', gridColumn: '2 / 3' },
    image: (index) => ({ width: '100%', height: '250px', objectFit: 'cover' }),
    content: { 
      gridColumn: '1 / 2', fontSize: '18px', lineHeight: '2', 
      color: '#333', padding: '0 40px', borderRight: '1px solid #ddd' 
    },
    decor: { gridColumn: '1/-1', padding: '20px 40px', borderTop: '1px solid #eee', fontSize: '12px', color: '#999' },
  },
};


// ==========================================
// --- 控制面板 UI 样式 ---
// ==========================================
const styles = {
  container: { display: 'flex', height: '100vh', fontFamily: '"Inter", sans-serif', background: '#f0f0f0' },
  sidebar: { width: '300px', background: '#fff', borderRight: '1px solid #e0e0e0', display: 'flex', flexDirection: 'column' },
  sidebarHeader: { padding: '20px', borderBottom: '1px solid #eee' },
  brand: { fontSize: '20px', margin: 0, fontWeight: 800 },
  tagline: { fontSize: '12px', color: '#666', margin: '5px 0 0' },
  inputSection: { padding: '20px', borderBottom: '1px solid #eee' },
  label: { display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '10px', color: '#333' },
  inputTitle: { width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '16px' },
  inputTextarea: { width: '100%', height: '100px', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', fontSize: '14px', resize: 'none' },
  imageUploadGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' },
  imageThumb: { width: '100%', height: '60px', objectFit: 'cover', borderRadius: '4px' },
  uploadBtn: { height: '60px', border: '2px dashed #ddd', background: '#f9f9f9', fontSize: '24px', color: '#aaa', cursor: 'pointer' },
  presetList: { display: 'flex', flexDirection: 'column', gap: '10px' },
  presetBtn: { textAlign: 'left', padding: '15px', border: '2px solid transparent', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' },
  presetName: { fontWeight: '700', fontSize: '14px', marginBottom: '3px', color: '#000' },
  presetDesc: { fontSize: '12px', color: '#666' },
  previewCanvas: { flex: 1, background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  imagePlaceholder: { display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '300px', background: '#eee', color: '#aaa', fontSize: '14px' },
};

export default App;