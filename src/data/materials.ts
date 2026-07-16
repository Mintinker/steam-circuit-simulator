import { MaterialItem } from '../types';

export const MATERIALS: MaterialItem[] = [
  {
    id: 'gold-key',
    name: '铜质钥匙',
    isConductor: true,
    color: '#E3A857',
    description: '一把黄铜制的复古钥匙，表面散发着温暖的金色金属光泽。',
    scienceFact: '黄铜是铜和锌的合金。金属晶体内部包含排列整齐的金属阳离子和可以自由移动的【自由电子】。在电场驱动下自由电子定向极快流动，电阻极低，从而流过高达 240mA 的强电流，灯泡发出明亮白光！',
    measuredCurrentMa: 240
  },
  {
    id: 'iron-nail',
    name: '生锈铁钉',
    isConductor: true,
    color: '#8B7D73',
    description: '一枚普通的钢铁钉子，尖端带有一点橙褐色的粗糙铁锈。',
    scienceFact: '钢铁属于优质金属导体，内部含有大量的自由电子。虽然铁钉表面的铁锈（主要成分是水合三氧化二铁）是绝缘体，但只要鳄鱼夹的金属齿穿透薄锈层接触到内部钢铁核心，电荷依然能顺利流动，测得约 180mA 的电流（因铁锈接触电阻和铁本身电阻率略高而稍逊于铜）。',
    measuredCurrentMa: 180
  },
  {
    id: 'paper-clip',
    name: '金属回形针',
    isConductor: true,
    color: '#A2A9AF',
    description: '一个办公室常见的曲别针，由镀镍钢丝弯折而成，表面光洁。',
    scienceFact: '回形针是由钢丝制成的（铁和碳的合金）。在金属晶格中，原子的外层价电子脱离束缚，形成在整个金属内部自由定向移动的电子。得益于镀镍钢丝极高的导电率，测得 230mA 的工作电流，灯泡明亮！',
    measuredCurrentMa: 230
  },
  {
    id: 'alu-foil',
    name: '家用铝箔纸',
    isConductor: true,
    color: '#CFD6DF',
    description: '一张薄如蝉翼、微微起皱的银色铝箔纸，能反射耀眼的光线。',
    scienceFact: '铝是第三主族的轻金属。其原子的最外层价电子极易脱离原子核束缚，在晶体内部形成极高密度的“自由电子气”。这就是铝箔纸虽然极薄却仍拥有约 220mA 高传导电流的科学奥秘！',
    measuredCurrentMa: 220
  },
  {
    id: 'pencil-lead',
    name: '2B铅笔芯',
    isConductor: true,
    color: '#4B4D52',
    description: '一根深灰色的石墨铅笔芯，虽然脆弱，但带有独特的黑色金属滑腻感。',
    scienceFact: '【独特的非金属导体！】铅笔芯并不含“铅”，而是由石墨和少量粘土混合烧结而成。石墨属于碳原子 $sp^2$ 杂化形成的层状晶体，层间存在大量未参与成键、可以自由移动的离域电子（大 $\pi$ 键），这使它具有中等的导电性。因为混合了粘土杂质导致整体电阻较大，电流降至 120mA，灯泡呈现温和的暖黄微光！',
    measuredCurrentMa: 120
  },
  {
    id: 'copper-coin',
    name: '铜质硬币',
    isConductor: true,
    color: '#CD7F32',
    description: '一枚带着历史沧桑感的青铜硬币，圆圈雕琢精美。',
    scienceFact: '这枚硬币富含铜元素。在室温下，铜的电导率在所有日常金属中名列前茅（仅次于银）。其内部极高浓度的超低阻碍自由电子，使其能传导高达 245mA 的强电流，几乎等同于无阻短路极值，灯泡全亮！',
    measuredCurrentMa: 245
  },
  {
    id: 'wet-clay',
    name: '湿润的超轻黏土',
    isConductor: true,
    color: '#A8DADC',
    description: '一块软绵绵、湿润的淡蓝色超轻黏土，富含水分、发泡成分和可溶性防腐盐。',
    scienceFact: '【混合物电解质导电！】湿润的黏土之所以导电，是因为内部含有大量水、甘油以及可电离的防腐盐类成分。水分子促使这些盐类解离出自由移动的【正、负阴阳离子】。在外部电压驱动下，这些重离子（而不是金属中的轻质自由电子）缓慢作定向移动，由于水中离子移动阻力（电阻率）极大，电流仅有约 55mA，白炽灯只能发出极为微弱的暗红光！',
    measuredCurrentMa: 55
  },
  {
    id: 'dry-clay',
    name: '干燥的超轻黏土',
    isConductor: false,
    color: '#E9C46A',
    description: '一块完全风干、变得像干瘪发泡泡沫一样轻且硬邦邦的黏土。',
    scienceFact: '【水分蒸发带来的物性突变】超轻黏土在彻底风干、脱水固化后，其内部原本赖以电离和移动阴阳离子的极性水分子介质完全蒸发，游离载流子通道彻底消失，所有的分子结构紧密结合。在没有电荷传导载体的情况下，它完全失去了导电能力，由良导体彻底退化为绝缘体（电流 0mA）！',
    measuredCurrentMa: 0
  },
  {
    id: 'plastic-ruler',
    name: '塑料直尺',
    isConductor: false,
    color: '#5D9CEC',
    description: '一把半透明的亮蓝色塑料学生尺，带有一排排整齐的毫米刻度。',
    scienceFact: '塑料是高分子有机聚合物。原子的所有价电子都被牢牢局限在极其稳定的共价键中，禁带宽度极大。常温下其内部几乎找不到任何可以自由移动的电子或阴阳离子。因此无法传导电荷，测得电流为完美的 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'wooden-stick',
    name: '干燥的木棒',
    isConductor: false,
    color: '#C6A171',
    description: '一根天然树枝切段而成的扁平小木棒，表面具有清晰的年轮木纹。',
    scienceFact: '干燥的木材主要成分是纤维素和木质素，分子中的电子高度局域在共价键中。因为没有任何游离电荷和自由电子在常温下作移动介质，其阻值趋于无穷大，电流为 0mA，灯泡完全不亮。',
    measuredCurrentMa: 0
  },
  {
    id: 'rubber-band',
    name: '橡胶皮筋',
    isConductor: false,
    color: '#EC87C0',
    description: '一根弹性十足的明粉色高弹橡胶皮筋，拉伸性极佳。',
    scienceFact: '高弹橡胶分子原子的价电子受高分子共价轨道极其强力的束缚，禁带非常宽，不具有任何移动的自由电荷。在常温或中低电压下，电荷完全无法通过它，测得电流为 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'ceramic-shard',
    name: '陶瓷杯碎片',
    isConductor: false,
    color: '#F5F7FA',
    description: '一片边缘光滑的白瓷茶杯碎片，上面绘有优雅的青花釉彩。',
    scienceFact: '陶瓷由硅酸盐和金属氧化物经高温烧结而成，属于强离子共价固体。它的禁带能量极高，常温下自由电子和离子载流子浓度皆为零，属于极佳的高压输电绝缘子，电流为 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'glass-marble',
    name: '玻璃弹珠',
    isConductor: false,
    color: '#4FC1E9',
    description: '一颗圆润剔透的玻璃球，中心悬浮着几瓣绿色的叶状彩色缎带。',
    scienceFact: '玻璃是一种无定形的非晶态二氧化硅，常温下其价电子在能带中极难激发，处于完全被束缚的状态，不含任何可自由移动的载流子，导电率为零。所以灯泡完全熄灭，电流表测得 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'cotton-string',
    name: '纯棉线绳',
    isConductor: false,
    color: '#E6E9ED',
    description: '一段白色多股拧织的细棉线，柔软多茸，两端带有一些棉毛。',
    scienceFact: '棉线是由棉花多糖纤维加工而成，天然纤维素分子的电子轨道极其牢固，缺乏可供定向流动的自由电子，没有任何传导电荷的能力，因此是优良的绝缘体，电流为 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'paper-card',
    name: '硬纸片',
    isConductor: false,
    color: '#FC6E51',
    description: '一张鲜艳橙色的矩形卡纸，剪裁整齐，质地干脆。',
    scienceFact: '纸张由植物木纤维经脱水干燥和压缩制造而成，干燥状态下内部不含任何游离电荷和自由离子，属于安全的阻绝电荷移动的高电阻有机介质，电流为 0mA。',
    measuredCurrentMa: 0
  },
  {
    id: 'wax-block',
    name: '固体石蜡块',
    isConductor: false,
    color: '#FFCE54',
    description: '一块有些油润感的乳白色正方形蜡烛块，中间露出一小截棉芯。',
    scienceFact: '石蜡是高分子量饱和烷烃聚合物，属于典型的非极性共价化合物。其分子高度对称中性，没有松散电子，完全不具备传导带电粒子的条件，是十分安全的电学封装绝缘材料，电流为 0mA。',
    measuredCurrentMa: 0
  }
];
