import React, { useState } from 'react';
import { TrashCard } from './components/TrashCard';
import { SelectionModal } from './components/SelectionModal';
import { DetailModal } from './components/DetailModal';
import type { TrashCategory, SubItem } from './types';
import { 
  Trash2, 
  Newspaper, 
  GlassWater, 
  ShoppingBag, 
  Milk, 
  Cylinder 
} from 'lucide-react';

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<TrashCategory | null>(null);
  const [selectedSubItem, setSelectedSubItem] = useState<SubItem | null>(null);

  const categories: TrashCategory[] = [
    {
      id: 'trash',
      label: '쓰레기통',
      icon: <Trash2 size={40} />,
      color: 'bg-gray-100',
      subItems: [
        { id: 't1', title: '일반 쓰레기', description: '재활용이 불가능한 쓰레기입니다.\n종량제 봉투에 담아 배출해주세요.\n\n6개의 카테고리 안에 없는 쓰레기들은 웬만하면 다 일반 쓰레기 이지만, 약간 애매하다 싶으면 검색해보는 것이 제일 좋습니다!😊' },
        { id: 't2', title: '음식물 쓰레기', description: '동물의 뼈다귀 및 털, 조개나 게 같은 갑각류 껍데기, 견과류 껍데기, 과일의 씨, 알 껍질, 채소 뿌리 \n\n 이것들을 제외한 것들이 음식물 쓰레기 입니다. \n물기를 최대한 제거하여 전용 수거함에 배출하세요.' },
      ]
    },
    {
      id: 'paper',
      label: '종이류',
      icon: <Newspaper size={40} />,
      color: 'bg-amber-100',
      subItems: [
        { id: 'p1', title: '종이컵', description: '내용물을 비우고 물로 헹군 후, 종이팩 전용 수거함에 낱개보단 여러개를 모아 한번에 배출해주세요. \n\n 이물질에 오염되어 세척이 불가능하면 종량제봉투에 버려주세요.' },
        { id: 'p2', title: '종이 박스', description: '테이프, 택배 송장 등을 제거하고 박스를 납작하게 펼쳐서 배출해주세요.' },
        { id: 'p3', title: '종이팩', description: '내용물을 비우고 물로 헹군 후, 펼쳐서 말린 뒤 종이팩 전용 수거함에 배출해주세요. \n\n 종이팩 전용 수거함이 없다면, 끈 등으로 묶어 종이류에 배출해주세요.' },
      ]
    },
    {
      id: 'glass',
      label: '유리',
      icon: <GlassWater size={40} />,
      color: 'bg-emerald-100',
      subItems: [
        { id: 'g1', title: '유리병', description: '내용물을 깨끗이 헹궈서 비운 다음에 분리배출해 주세요.' },
        { id: 'g2', title: '깨진 유리', description: '수거하는 분이 다치지 않도록 신문지 등에 싸서 종량제 봉투에 버려주세요.' },
      ]
    },
    {
      id: 'vinyl',
      label: '비닐류',
      icon: <ShoppingBag size={40} />,
      color: 'bg-purple-100',
      subItems: [
        { id: 'v1', title: '일반 비닐', description: '내용물을 비우고 투명 봉투에 모아 배출해주세요.' },
        { id: 'v2', title: '랩, 고무장갑 등', description: '종량제봉투에 버리는 일반 쓰레기입니다.' },
      ]
    },
    {
      id: 'plastic',
      label: '플라스틱류',
      icon: <Milk size={40} />,
      color: 'bg-blue-100',
      subItems: [
        { id: 'pl1', title: '투명 페트병', description: '내용물을 비우고 라벨을 제거한 후, 찌그러뜨려 뚜껑을 닫고 전용 수거함에 배출해주세요.' },
        { id: 'pl2', title: '플라스틱 용기', description: '음식물 등 이물질을 물로 깨끗이 헹구고 얼룩을 완전히 제거한 후 배출해주세요. 얼룩이 남아있다면 일반 쓰레기입니다.' },
        { id: 'pl3', title: '칫솔, 문구류 등 플라스틱', description: '종량제봉투에 버리는 일반 쓰레기입니다.' },
      ]
    },
    {
      id: 'can',
      label: '캔류',
      icon: <Cylinder size={40} />,
      color: 'bg-slate-200',
      subItems: [
        { id: 'c1', title: '일반 캔', description: '내용물을 비우고 플라스틱 뚜껑 등 금속캔과 다른 재질은 제거한 후 물로 헹궈서 배출해주세요.' },
        { id: 'c2', title: '부탄가스, 살충제', description: '가급적 통풍이 잘되는 장소에서 노즐을 누르는 등 내용물을 완전히 제거한 후 배출해주세요.' },
      ]
    },
  ];

  const handleCategoryClick = (category: TrashCategory) => {
    setSelectedCategory(category);
    setSelectedSubItem(null);
  };

  const handleSubItemClick = (item: SubItem) => {
    setSelectedSubItem(item);
  };

  const closeAll = () => {
    setSelectedCategory(null);
    setSelectedSubItem(null);
  };

  const backToCategory = () => {
    setSelectedSubItem(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      </div>

      <img src="./logo.png" className="w-60 h-60 mb-0" />

      <div className="z-10 w-full max-w-xl grid grid-cols-2 gap-3">
        {categories.map((cat) => (
          <TrashCard
            key={cat.id}
            label={cat.label}
            icon={cat.icon}
            color={cat.color}
            onClick={() => handleCategoryClick(cat)}
          />
        ))}
      </div>

      {selectedCategory && !selectedSubItem && (
        <SelectionModal 
          category={selectedCategory} 
          onClose={closeAll}
          onSelectSubItem={handleSubItemClick}
        />
      )}

      {selectedCategory && selectedSubItem && (
        <DetailModal 
          category={selectedCategory}
          item={selectedSubItem}
          onBack={backToCategory}
          onClose={closeAll}
        />
      )}
    </div>
  );
};

export default App;