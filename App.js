import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';

const audioSources = [
  require('./assets/starboy-push.wav'),
  require('./assets/cardio-spark.wav'),
  require('./assets/recovery-flow.wav'),
  require('./assets/core-drive.wav'),
  require('./assets/cardio-spark.wav'),
  require('./assets/core-drive.wav'),
];

const songs = [
  { title: 'Starboy', artist: 'Abel Tesfaye', bpm: 93, mood: '胸推律动', duration: 28, workout: '胸部力量', colors: ['#d91b62', '#3d1e63'], lyrics: ['P1 cleaner than your church shoes, ah', '推起重量，胸口打开', "All-red Lamb' just to tease you, ah", '控制下放，保持呼吸', "Look what you've done"] },
  { title: 'I Forgot That You Existed', artist: 'Taylor Swift', bpm: 122, mood: '有氧冲刺', duration: 28, workout: '燃脂有氧', colors: ['#e99fcc', '#6cbbe2'], lyrics: ['How many days did I spend thinking', '提膝加速，保持节拍', "It isn't love, it isn't hate", '副歌冲刺二十秒', 'So peaceful and quiet'] },
  { title: '反光', artist: '孙燕姿', bpm: 74, mood: '拉伸恢复', duration: 28, workout: '肩背拉伸', colors: ['#e39a58', '#9c315d'], lyrics: ['我看见反光', '肩背打开，慢慢吸气', '每一次呼吸', '停留十秒再换边', '继续向前'] },
  { title: 'Bedtime Stories', artist: 'Workout Edit', bpm: 104, mood: '核心驱动', duration: 28, workout: '核心稳定', colors: ['#a26338', '#202533'], lyrics: ['Set the pace', '卷腹收紧，吐气发力', 'Every rep lands', '平板支撑，核心锁住', 'Finish strong'] },
  { title: 'DeepTalk', artist: '科技早8点', bpm: 122, mood: '节奏热身', duration: 28, workout: '全身热身', colors: ['#25344a', '#0d1017'], lyrics: ['慢慢打开肩背', '开合跳，进入状态', '停留十秒', '高抬腿，跟上鼓点', '恢复完成'] },
  { title: "I'm OK", artist: 'David Tao', bpm: 104, mood: '腿部稳定', duration: 28, workout: '腿臀训练', colors: ['#b6aa20', '#4c561f'], lyrics: ["I'm OK", '深蹲下放，膝盖稳定', '不要塌腰', '臀桥顶峰停一秒', '最后十秒'] },
];

const moves = [['哑铃卧推','胸','4 组 · 每组 60s'],['上斜哑铃卧推','胸','4 组 · 10 次'],['下斜哑铃卧推','胸','4 组 · 10 次'],['窄距哑铃卧推','臂','3 组 · 12 次'],['哑铃飞鸟','胸','3 组 · 12 次']];

const trainingExercises = [
  { id:'bench', name:'哑铃卧推', part:'胸', equipment:'哑铃 + 平板凳', target:'4 组 x 8-10 次', rest:90, last:'20kg x 10', best:'24kg x 8', cue:'肩胛后收，手肘约 45 度，下放 2 秒。', mistake:'不要耸肩、弹胸或让手腕后折。', sets:[{kg:'22.5',reps:'10',rpe:'8',done:true},{kg:'22.5',reps:'9',rpe:'8.5',done:false},{kg:'20',reps:'10',rpe:'8',done:false},{kg:'20',reps:'10',rpe:'8',done:false}] },
  { id:'incline', name:'上斜哑铃卧推', part:'上胸', equipment:'哑铃 + 上斜凳', target:'3 组 x 10-12 次', rest:75, last:'17.5kg x 11', best:'20kg x 10', cue:'凳角 30 度左右，推向锁骨上方。', mistake:'不要把上斜角度调太高，否则肩部代偿。', sets:[{kg:'17.5',reps:'12',rpe:'7.5',done:false},{kg:'17.5',reps:'10',rpe:'8',done:false},{kg:'15',reps:'12',rpe:'8',done:false}] },
  { id:'fly', name:'哑铃飞鸟', part:'胸', equipment:'哑铃', target:'3 组 x 12-15 次', rest:60, last:'10kg x 14', best:'12kg x 12', cue:'微屈肘，感受胸肌拉伸，不追求大重量。', mistake:'不要把动作做成卧推，也不要过度下放拉扯肩。', sets:[{kg:'10',reps:'15',rpe:'8',done:false},{kg:'10',reps:'13',rpe:'8',done:false},{kg:'8',reps:'15',rpe:'8',done:false}] },
  { id:'high-knee', name:'高抬腿冲刺', part:'有氧', equipment:'徒手', target:'4 组 x 30 秒', rest:45, last:'30秒 x 4', best:'40秒 x 4', cue:'身体直立，膝盖抬到髋部高度，跟住鼓点。', mistake:'不要弯腰低头，也不要脚掌重砸地面。', sets:[{kg:'0',reps:'30秒',rpe:'8',done:false},{kg:'0',reps:'30秒',rpe:'8',done:false},{kg:'0',reps:'30秒',rpe:'8.5',done:false},{kg:'0',reps:'20秒',rpe:'9',done:false}] },
  { id:'burpee', name:'波比跳', part:'全身', equipment:'徒手', target:'3 组 x 12 次', rest:60, last:'10 次 x 3', best:'15 次 x 3', cue:'下蹲、后跳、俯撑、收腿、起跳连贯完成。', mistake:'不要塌腰俯撑，落地时膝盖内扣。', sets:[{kg:'0',reps:'12',rpe:'8.5',done:false},{kg:'0',reps:'10',rpe:'9',done:false},{kg:'0',reps:'10',rpe:'9',done:false}] },
  { id:'shoulder-stretch', name:'肩背拉伸', part:'肩背', equipment:'瑜伽垫', target:'3 组 x 40 秒', rest:30, last:'40秒 x 3', best:'60秒 x 3', cue:'呼吸放慢，肩胛向下，感受胸椎打开。', mistake:'不要用疼痛换幅度，酸胀即可。', sets:[{kg:'0',reps:'40秒',rpe:'4',done:false},{kg:'0',reps:'40秒',rpe:'4',done:false},{kg:'0',reps:'40秒',rpe:'4',done:false}] },
  { id:'lat-stretch', name:'背阔肌拉伸', part:'背', equipment:'固定支撑', target:'2 组 x 45 秒', rest:30, last:'45秒 x 2', best:'60秒 x 2', cue:'手臂向前延展，臀部向后坐，保持稳定呼吸。', mistake:'不要耸肩或憋气。', sets:[{kg:'0',reps:'45秒',rpe:'3',done:false},{kg:'0',reps:'45秒',rpe:'3',done:false}] },
];
const routines = [
  { name:'胸部力量', detail:'卧推主项 · 10 组 · 约 32 分钟', tag:'今日推荐', songIndex:0, exerciseIndex:0 },
  { name:'燃脂有氧', detail:'高抬腿/波比/开合跳 · 18 分钟', tag:'BPM 匹配', songIndex:1, exerciseIndex:3 },
  { name:'肩背拉伸', detail:'肩袖/胸椎/背阔肌 · 12 分钟', tag:'恢复日', songIndex:2, exerciseIndex:5 },
];

const tabs = [['discover','发现'],['workout','训练'],['player','播放'],['records','记录'],['music','音乐'],['profile','我的']];
const appleMusicSetup = {
  tokenEndpoint: 'http://localhost:8787/apple-music/developer-token',
  developerConfigured: false,
};
const appleMusicStatusText = {
  notConfigured: '未配置开发者密钥',
  unauthorized: '等待 Apple Music 授权',
  authorized: '已授权 Apple Music',
  subscriptionRequired: '需要 Apple Music 会员',
  fallbackLocal: 'Apple Music 待接入，当前使用本地兜底播放',
};
const appleMusicMockResults = [
  { id:'am-starboy', title:'Starboy', artist:'The Weeknd', album:'Starboy', artworkUrl:null, duration:241, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'1156172520'}, localSongIndex:0, workout:'胸部力量', category:'力量', match:'93 BPM · 适合卧推主项', reason:'低速律动适合控制离心和稳定推起。' },
  { id:'am-cardio', title:'Blinding Lights', artist:'The Weeknd', album:'After Hours', artworkUrl:null, duration:200, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'1499378108'}, localSongIndex:1, workout:'燃脂有氧', category:'有氧', match:'122 BPM · 适合间歇冲刺', reason:'鼓点密集，适合高抬腿、开合跳和波比循环。' },
  { id:'am-recovery', title:'Anti-Hero', artist:'Taylor Swift', album:'Midnights', artworkUrl:null, duration:201, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'1649434004'}, localSongIndex:2, workout:'肩背拉伸', category:'恢复', match:'74 BPM · 适合拉伸呼吸', reason:'节奏更平稳，适合肩背打开和呼吸恢复。' },
  { id:'am-core', title:'Believer', artist:'Imagine Dragons', album:'Evolve', artworkUrl:null, duration:204, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'1411625594'}, localSongIndex:3, workout:'核心稳定', category:'核心', match:'104 BPM · 适合核心抗伸展', reason:'段落冲击感强，适合卷腹和平板支撑切换。' },
  { id:'am-warmup', title:'Levitating', artist:'Dua Lipa', album:'Future Nostalgia', artworkUrl:null, duration:203, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'1500881883'}, localSongIndex:4, workout:'全身热身', category:'热身', match:'122 BPM · 适合动态热身', reason:'轻快节奏适合开合跳、肩绕环和髋关节激活。' },
  { id:'am-leg', title:'Can’t Hold Us', artist:'Macklemore & Ryan Lewis', album:'The Heist', artworkUrl:null, duration:258, source:'appleMusic', providerPayload:{storefront:'us', catalogId:'560097651'}, localSongIndex:5, workout:'腿臀训练', category:'力量', match:'104 BPM · 适合深蹲节奏', reason:'副歌推进感适合深蹲、臀桥和弓步。' },
];
const appleCategories = ['全部','力量','有氧','恢复','核心','热身'];

const openMusicSetup = {
  jamendoClientId: '',
  internetArchiveEnabled: true,
};
const openMusicStatusText = {
  idle: '输入关键词搜索可完整播放的开放音乐',
  loading: '正在搜索开放曲库...',
  ready: '已找到可在线播放的完整音乐',
  noExact: '没有找到精确结果，已推荐可在线播放的开放音乐',
  error: '开放曲库搜索失败，已切换到在线开放推荐',
  fallbackLocal: '当前使用本地音频兜底播放',
};
const openMusicFallbackResults = [
  { id:'open-curated-electronic', title:'SoundHelix Song 1', artist:'SoundHelix', album:'Royalty-free online demo', duration:372, artworkUrl:null, streamUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', source:'openCurated', workoutMatch:'燃脂有氧', category:'有氧', match:'在线完整音乐 · 适合间歇训练', reason:'搜索没有精确结果时推荐的可在线播放完整曲目。', localSongIndex:1 },
  { id:'open-curated-strength', title:'SoundHelix Song 2', artist:'SoundHelix', album:'Royalty-free online demo', duration:312, artworkUrl:null, streamUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', source:'openCurated', workoutMatch:'胸部力量', category:'力量', match:'在线完整音乐 · 适合力量训练', reason:'节奏稳定，适合力量训练时做组间节奏参考。', localSongIndex:0 },
  { id:'open-curated-recovery', title:'SoundHelix Song 3', artist:'SoundHelix', album:'Royalty-free online demo', duration:344, artworkUrl:null, streamUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', source:'openCurated', workoutMatch:'肩背拉伸', category:'恢复', match:'在线完整音乐 · 适合恢复拉伸', reason:'作为搜索失败时的在线兜底，不需要下载导入。', localSongIndex:2 },
  { id:'open-curated-core', title:'SoundHelix Song 4', artist:'SoundHelix', album:'Royalty-free online demo', duration:297, artworkUrl:null, streamUrl:'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', source:'openCurated', workoutMatch:'核心稳定', category:'核心', match:'在线完整音乐 · 适合核心训练', reason:'适合核心动作和循环训练的完整在线播放曲目。', localSongIndex:3 },
];


function formatTime(value){
  var safeValue = Math.max(0, Math.floor(value || 0));
  return String(Math.floor(safeValue/60)).padStart(2,'0') + ':' + String(safeValue%60).padStart(2,'0');
}
function AppButton({children,onPress,kind='ghost',style}){
  return <TouchableOpacity onPress={onPress} style={[styles.button, kind==='solid' && styles.solidButton, style]}><Text style={[styles.buttonText, kind==='solid' && styles.solidButtonText]}>{children}</Text></TouchableOpacity>;
}
function AlbumTile({song,onPress}){
  return <TouchableOpacity onPress={onPress} style={[styles.album,{backgroundColor:song.colors[0]}]}><View style={[styles.albumGlow,{backgroundColor:song.colors[1]}]} /><Text style={styles.albumTitle}>{song.title}</Text></TouchableOpacity>;
}


function getReplayMotionType(theme){
  var text = String(theme || '').toLowerCase();
  if (text.includes('\u6709\u6c27') || text.includes('\u70ed\u8eab') || text.includes('cardio')) return 'cardio';
  if (text.includes('\u6062\u590d') || text.includes('\u62c9\u4f38') || text.includes('recovery')) return 'recovery';
  if (text.includes('\u6838\u5fc3') || text.includes('core')) return 'core';
  return 'strength';
}
function MotionLimb({ style, animatedStyle }){
  return <Animated.View style={[styles.motionLimb, style, animatedStyle]} />;
}

function PoseStroke({ children, color }){
  return <G stroke={color || '#eef3ff'} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" fill="none">{children}</G>;
}
function BenchPressPose({ phase }){
  var isTop = phase === 'top';
  var barY = isTop ? 48 : 78;
  return <Svg width="100%" height="100%" viewBox="0 0 320 220">
    <Ellipse cx="160" cy="118" rx="104" ry="86" fill="rgba(112,230,255,0.10)" />
    <Line x1="58" y1="150" x2="248" y2="150" stroke="rgba(220,230,240,0.44)" strokeWidth="14" strokeLinecap="round" />
    <Line x1="82" y1="156" x2="82" y2="190" stroke="rgba(220,230,240,0.28)" strokeWidth="8" strokeLinecap="round" />
    <Line x1="224" y1="156" x2="224" y2="190" stroke="rgba(220,230,240,0.28)" strokeWidth="8" strokeLinecap="round" />
    <Circle cx="78" cy="127" r="21" fill="#f6f1ff" />
    <Path d="M105 138 C132 126, 171 126, 202 138" stroke="#ffffff" strokeWidth="30" strokeLinecap="round" fill="none" />
    <PoseStroke color="#71e7ff">
      {isTop ? <Path d="M132 128 L132 86 L132 52" /> : <Path d="M132 128 L122 104 L122 80" />}
      {isTop ? <Path d="M174 128 L174 86 L174 52" /> : <Path d="M174 128 L184 104 L184 80" />}
    </PoseStroke>
    <Line x1="104" y1={barY} x2="202" y2={barY} stroke="#e8eef7" strokeWidth="7" strokeLinecap="round" />
    <Rect x="92" y={barY - 14} width="14" height="28" rx="6" fill="#ff5da8" />
    <Rect x="202" y={barY - 14} width="14" height="28" rx="6" fill="#ff5da8" />
    <PoseStroke color="#ff5da8">
      <Path d="M198 142 L226 166 L254 166" />
      <Path d="M180 144 L205 176 L238 176" />
    </PoseStroke>
    <Circle cx="226" cy="166" r="4" fill="rgba(255,255,255,.38)" />
    <Circle cx="205" cy="176" r="4" fill="rgba(255,255,255,.38)" />
    <Line x1="46" y1="198" x2="274" y2="198" stroke="rgba(255,93,168,0.56)" strokeWidth="4" strokeLinecap="round" />
  </Svg>;
}
function CardioPose({ phase }){
  var top = phase === 'top';
  return <Svg width="100%" height="100%" viewBox="0 0 320 220">
    <Ellipse cx="160" cy="118" rx="94" ry="86" fill="rgba(112,230,255,0.10)" />
    <Circle cx="166" cy={top ? 54 : 62} r="20" fill="#f6f1ff" />
    <Path d={top ? 'M154 84 L138 130' : 'M154 88 L168 132'} stroke="#fff" strokeWidth="28" strokeLinecap="round" fill="none" />
    <PoseStroke color="#71e7ff"><Path d={top ? 'M148 92 L105 116' : 'M160 92 L206 116'} /><Path d={top ? 'M160 96 L204 79' : 'M150 96 L108 78'} /></PoseStroke>
    <PoseStroke color="#ff5da8"><Path d={top ? 'M140 130 L101 172 L74 174' : 'M166 130 L208 162 L238 152'} /><Path d={top ? 'M140 132 L184 160 L214 188' : 'M166 132 L126 168 L102 194'} /></PoseStroke>
    <Line x1="52" y1="198" x2="270" y2="198" stroke="rgba(255,93,168,.5)" strokeWidth="4" strokeLinecap="round" />
    <Line x1="34" y1="91" x2="82" y2="91" stroke="rgba(112,230,255,.5)" strokeWidth="4" strokeLinecap="round" />
  </Svg>;
}
function RecoveryPose({ phase }){
  var top = phase === 'top';
  return <Svg width="100%" height="100%" viewBox="0 0 320 220">
    <Ellipse cx="160" cy="118" rx="94" ry="86" fill="rgba(112,230,255,0.10)" />
    <Circle cx={top ? 148 : 158} cy="52" r="20" fill="#f6f1ff" />
    <Path d={top ? 'M151 78 C136 110, 137 138, 154 162' : 'M160 80 C160 112, 158 139, 156 164'} stroke="#fff" strokeWidth="28" strokeLinecap="round" fill="none" />
    <PoseStroke color="#71e7ff"><Path d={top ? 'M145 86 L96 58' : 'M154 88 L110 90'} /><Path d={top ? 'M158 88 L205 118' : 'M166 91 L208 96'} /></PoseStroke>
    <PoseStroke color="#ff5da8"><Path d="M154 160 L120 198" /><Path d="M158 162 L205 198" /></PoseStroke>
    <Circle cx="160" cy="112" r="74" stroke="rgba(112,230,255,.28)" strokeWidth="2" fill="none" />
    <Line x1="70" y1="198" x2="250" y2="198" stroke="rgba(255,93,168,.48)" strokeWidth="4" strokeLinecap="round" />
  </Svg>;
}
function CorePose({ phase }){
  var top = phase === 'top';
  return <Svg width="100%" height="100%" viewBox="0 0 320 220">
    <Ellipse cx="160" cy="118" rx="104" ry="70" fill="rgba(112,230,255,0.10)" />
    <Circle cx="82" cy={top ? 112 : 118} r="18" fill="#f6f1ff" />
    <Path d={top ? 'M105 124 L204 130' : 'M105 128 L204 136'} stroke="#fff" strokeWidth="27" strokeLinecap="round" fill="none" />
    <PoseStroke color="#71e7ff"><Path d="M112 132 L92 170" /><Path d="M135 134 L118 172" /></PoseStroke>
    <PoseStroke color="#ff5da8"><Path d="M205 132 L256 162" /><Path d="M196 139 L246 178" /></PoseStroke>
    <Line x1="90" y1="110" x2="214" y2="118" stroke="rgba(112,230,255,.55)" strokeWidth="3" strokeLinecap="round" />
    <Line x1="58" y1="198" x2="270" y2="198" stroke="rgba(255,93,168,.5)" strokeWidth="4" strokeLinecap="round" />
  </Svg>;
}
function ReplayMotionFigure({ type, bpm }){
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(function(){
    pulse.setValue(0);
    var speed = type === 'recovery' ? 2200 : type === 'cardio' ? 720 : type === 'core' ? 1500 : 1150;
    var loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: speed, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: speed, useNativeDriver: true }),
    ]));
    loop.start();
    return function(){ loop.stop(); };
  }, [pulse, type]);
  var topOpacity = pulse.interpolate({ inputRange:[0,1], outputRange:[0.12,1] });
  var bottomOpacity = pulse.interpolate({ inputRange:[0,1], outputRange:[1,0.12] });
  var glowScale = pulse.interpolate({ inputRange:[0,1], outputRange:[1,1.04] });
  var caption = type === 'cardio' ? 'Sprint loop' : type === 'recovery' ? 'Recovery flow' : type === 'core' ? 'Core control' : 'Bench press';
  var Pose = type === 'cardio' ? CardioPose : type === 'recovery' ? RecoveryPose : type === 'core' ? CorePose : BenchPressPose;
  return <View style={styles.motionStage}>
    <Animated.View style={[styles.motionAura,{transform:[{scale:glowScale}]}]} />
    <View style={styles.motionGridLineA} /><View style={styles.motionGridLineB} />
    <Animated.View style={[styles.svgPoseLayer,{opacity:bottomOpacity}]}><Pose phase="bottom" /></Animated.View>
    <Animated.View style={[styles.svgPoseLayer,{opacity:topOpacity}]}><Pose phase="top" /></Animated.View>
    <Text style={styles.figureCaption}>{caption} / {bpm} BPM</Text>
  </View>;
}
function ReplayCard({ replay }){
  var type = getReplayMotionType(replay.theme);
  return <View style={styles.replayCard}>
    <View style={styles.replayTop}><View><Text style={styles.replayEyebrow}>{'\u8fd0\u52a8\u56de\u653e'}</Text><Text style={styles.replayTitle}>{replay.theme}</Text></View><Text style={styles.replayBadge}>{replay.bpm} BPM</Text></View>
    <ReplayMotionFigure type={type} bpm={replay.bpm} />
    <View style={styles.replayMetricGrid}>
      <View style={styles.replayMetric}><Text style={styles.replayMetricValue}>{replay.minutes}</Text><Text style={styles.replayMetricLabel}>{'\u5206\u949f'}</Text></View>
      <View style={styles.replayMetric}><Text style={styles.replayMetricValue}>{replay.sets}</Text><Text style={styles.replayMetricLabel}>{'\u5b8c\u6210\u7ec4'}</Text></View>
      <View style={styles.replayMetric}><Text style={styles.replayMetricValue}>{replay.volume}</Text><Text style={styles.replayMetricLabel}>kg {'\u5bb9\u91cf'}</Text></View>
    </View>
    <View style={styles.replayInsight}><Text style={styles.replayInsightTitle}>{'\u6700\u71c3\u9636\u6bb5'}</Text><Text style={styles.replayInsightText}>{replay.peakMoment}</Text></View>
    <View style={styles.replayTags}><Text style={styles.replayTag}>{replay.source}</Text><Text style={styles.replayTag}>{replay.motionLabel}</Text><Text style={styles.replayTag}>{'\u53ef\u5206\u4eab\u5361\u7247'}</Text></View>
  </View>;
}

export default function App(){
  const player = useAudioPlayer(audioSources[0], { updateInterval: 500 });
  const status = useAudioPlayerStatus(player);
  const [tab,setTab]=useState('discover');
  const [query,setQuery]=useState('starboy');
  const [musicSource,setMusicSource]=useState('local');
  const [appleMusicStatus,setAppleMusicStatus]=useState('notConfigured');
  const [appleQuery,setAppleQuery]=useState('starboy');
  const [appleCategory,setAppleCategory]=useState('全部');
  const [appleResults,setAppleResults]=useState(appleMusicMockResults);
  const [selectedAppleTrack,setSelectedAppleTrack]=useState(null);
  const [openQuery,setOpenQuery]=useState('electronic workout');
  const [openCategory,setOpenCategory]=useState('全部');
  const [openMusicStatus,setOpenMusicStatus]=useState('idle');
  const [openResults,setOpenResults]=useState(openMusicFallbackResults);
  const [selectedOpenTrack,setSelectedOpenTrack]=useState(null);
  const [songIndex,setSongIndex]=useState(0);
  const [setsDone,setSetsDone]=useState(1);
  const [activeExercise,setActiveExercise]=useState(0);
  const [workoutMode,setWorkoutMode]=useState('log');
  const [restSeconds,setRestSeconds]=useState(90);
  const [exerciseLogs,setExerciseLogs]=useState(trainingExercises.map(function(item){ return item.sets; }));
  const [favorites,setFavorites]=useState(3);
  const [records,setRecords]=useState({workouts:4,songs:12,minutes:186});
  const [latestReplay,setLatestReplay]=useState({ minutes:36, sets:18, peakMoment:'\u526f\u6b4c\u51b2\u523a ? \u9ad8\u80fd\u6bb5\u843d', volume:1860, bpm:104, theme:'\u80f8\u90e8\u529b\u91cf', source:'\u672c\u5730\u97f3\u9891', motionLabel:'Strength pulse' });
  const song=songs[songIndex];

  const exercise = trainingExercises[activeExercise];
  const currentSets = exerciseLogs[activeExercise];
  const completedSets = currentSets.filter(function(item){return item.done;}).length;
  const workoutVolume = exerciseLogs.flat().reduce(function(total,item){ return total + (item.done ? Number(item.kg || 0) * Number(item.reps || 0) : 0); }, 0);
  const bestCompletedSet = currentSets.filter(function(item){return item.done;}).sort(function(a,b){ return Number(b.kg || 0) * Number(b.reps || 0) - Number(a.kg || 0) * Number(a.reps || 0); })[0];
  const estimatedOneRepMax = bestCompletedSet ? Math.round(Number(bestCompletedSet.kg || 0) * (1 + Number(bestCompletedSet.reps || 0) / 30)) : 0;

  const currentTime = status?.currentTime || 0;
  const trackDuration = status?.duration || song.duration;
  const lyricIndex = Math.floor(currentTime / 4) % song.lyrics.length;
  const progress = Math.min(100, Math.max(0, (currentTime / trackDuration) * 100));
  const restLeft = 45 - (Math.floor(currentTime) % 45);
  const currentLyric = song.lyrics[lyricIndex];
  const previousLyric = song.lyrics[(lyricIndex + song.lyrics.length - 1) % song.lyrics.length];
  const nextLyric = song.lyrics[(lyricIndex + 1) % song.lyrics.length];

  function togglePlayback(){
    if (status?.playing) {
      player.pause();
      return;
    }
    if (currentTime >= trackDuration - 0.5) player.seekTo(0);
    player.play();
  }
  function chooseSong(index){
    setSongIndex(index);
    setSelectedAppleTrack(null);
    setSelectedOpenTrack(null);
    setMusicSource('local');
    player.replace(audioSources[index]);
    player.seekTo(0);
    player.play();
    setTab('player');
  }
  function authorizeAppleMusic(){
    setMusicSource('appleMusic');
    if (!appleMusicSetup.developerConfigured) {
      setAppleMusicStatus('notConfigured');
      return;
    }
    setAppleMusicStatus('unauthorized');
  }
  function searchAppleMusic(categoryOverride){
    var category = categoryOverride || appleCategory;
    var text = appleQuery.trim().toLowerCase();
    var results = appleMusicMockResults.filter(function(item){
      var textMatch = !text || (item.title + ' ' + item.artist + ' ' + item.album + ' ' + item.workout).toLowerCase().includes(text);
      var categoryMatch = category === '全部' || item.category === category;
      return textMatch && categoryMatch;
    });
    setAppleResults(results.length ? results : appleMusicMockResults.filter(function(item){ return category === '全部' || item.category === category; }));
    setMusicSource('appleMusic');
    if (!appleMusicSetup.developerConfigured) setAppleMusicStatus('notConfigured');
  }
  function selectAppleMusicTrack(track){
    setSelectedAppleTrack(track);
    setSelectedOpenTrack(null);
    setMusicSource('appleMusic');
    setAppleMusicStatus(appleMusicSetup.developerConfigured ? 'authorized' : 'fallbackLocal');
    player.replace(audioSources[track.localSongIndex]);
    player.seekTo(0);
    player.play();
    setSongIndex(track.localSongIndex);
    setTab('player');
  }

  function mapOpenTrackToWorkout(item,index){
    var text = (item.title + ' ' + item.artist + ' ' + item.album + ' ' + (item.category || '')).toLowerCase();
    if (text.includes('rock') || text.includes('strength') || text.includes('power')) return { category:'力量', workoutMatch:'胸部力量', localSongIndex:0, match:'力量节奏 · 适合主项训练', reason:'歌曲能量较强，适合卧推、深蹲或硬拉的稳定节奏。' };
    if (text.includes('ambient') || text.includes('relax') || text.includes('meditation') || text.includes('slow')) return { category:'恢复', workoutMatch:'肩背拉伸', localSongIndex:2, match:'恢复节奏 · 适合拉伸', reason:'氛围更平缓，适合肩背拉伸和训练后恢复。' };
    if (text.includes('core') || text.includes('beat')) return { category:'核心', workoutMatch:'核心稳定', localSongIndex:3, match:'中速节奏 · 适合核心训练', reason:'节奏稳定，适合卷腹、平板支撑和抗旋转训练。' };
    return { category:'有氧', workoutMatch:'燃脂有氧', localSongIndex:(index % 2) ? 4 : 1, match:'高能节奏 · 适合有氧', reason:'适合高抬腿、开合跳和循环训练。' };
  }
  function normalizeArchiveTrack(doc, file, index){
    var title = doc.title || doc.identifier || 'Internet Archive Track';
    var artist = Array.isArray(doc.creator) ? doc.creator.join(', ') : (doc.creator || 'Internet Archive');
    var workout = mapOpenTrackToWorkout({ title:title, artist:artist, album:doc.identifier, category:doc.subject || '' }, index);
    return Object.assign({
      id: 'ia-' + doc.identifier + '-' + index,
      title: title,
      artist: artist,
      album: doc.identifier,
      duration: Number(file?.length || doc.avg_rating || 180) || 180,
      artworkUrl: 'https://archive.org/services/img/' + doc.identifier,
      streamUrl: 'https://archive.org/download/' + encodeURIComponent(doc.identifier) + '/' + encodeURIComponent(file.name),
      source: 'internetArchive',
      providerPayload: { identifier: doc.identifier, file: file.name },
    }, workout);
  }
  async function searchInternetArchive(query){
    var q = encodeURIComponent('(mediatype:audio) AND (' + (query || 'electronic music') + ')');
    var url = 'https://archive.org/advancedsearch.php?q=' + q + '&fl[]=identifier&fl[]=title&fl[]=creator&fl[]=subject&rows=8&page=1&output=json';
    var response = await fetch(url);
    if (!response.ok) throw new Error('Archive search failed');
    var data = await response.json();
    var docs = data?.response?.docs || [];
    var tracks = [];
    for (var i = 0; i < docs.length && tracks.length < 6; i++) {
      try {
        var metadataResponse = await fetch('https://archive.org/metadata/' + encodeURIComponent(docs[i].identifier));
        if (!metadataResponse.ok) continue;
        var metadata = await metadataResponse.json();
        var file = (metadata.files || []).find(function(item){
          var name = (item.name || '').toLowerCase();
          return name.endsWith('.mp3') || name.endsWith('.m4a') || name.endsWith('.ogg');
        });
        if (file) tracks.push(normalizeArchiveTrack(docs[i], file, tracks.length));
      } catch (error) {}
    }
    return tracks;
  }
  async function searchOpenMusic(categoryOverride){
    var category = categoryOverride || openCategory;
    setMusicSource('openMusic');
    setOpenMusicStatus('loading');
    try {
      var query = openQuery.trim() || 'electronic workout';
      var tracks = await searchInternetArchive(query);
      var filtered = tracks.filter(function(item){ return category === '全部' || item.category === category; });
      var nextResults = filtered.length ? filtered : tracks;
      if (!nextResults.length) {
        var noExactFallback = openMusicFallbackResults.filter(function(item){ return category === '全部' || item.category === category; });
        setOpenResults(noExactFallback.length ? noExactFallback : openMusicFallbackResults);
        setOpenMusicStatus('noExact');
        return;
      }
      setOpenResults(nextResults);
      setOpenMusicStatus('ready');
    } catch (error) {
      var fallback = openMusicFallbackResults.filter(function(item){ return category === '全部' || item.category === category; });
      setOpenResults(fallback.length ? fallback : openMusicFallbackResults);
      setOpenMusicStatus('error');
    }
  }
  function selectOpenMusicTrack(track){
    setSelectedOpenTrack(track);
    setSelectedAppleTrack(null);
    setMusicSource('openMusic');
    setOpenMusicStatus(track.streamUrl ? 'ready' : 'fallbackLocal');
    player.replace(track.streamUrl ? { uri: track.streamUrl } : audioSources[track.localSongIndex]);
    player.seekTo(0);
    player.play();
    setSongIndex(track.localSongIndex || 0);
    setTab('player');
  }
  function searchSong(){
    var text=query.toLowerCase();
    var found=songs.findIndex(function(item){return (item.title+' '+item.artist).toLowerCase().includes(text);});
    chooseSong(found>=0?found:0);
  }
  function updateSet(exerciseIndex,setIndex,key,value){
    setExerciseLogs(function(current){
      return current.map(function(sets,index){
        if(index!==exerciseIndex) return sets;
        return sets.map(function(item,i){ return i===setIndex ? Object.assign({}, item, {[key]: value}) : item; });
      });
    });
  }
  function completeSet(setIndex){
    updateSet(activeExercise,setIndex,'done',true);
    setSetsDone(Math.max(setsDone,setIndex+1));
    setRestSeconds(exercise.rest);
  }
  function addSet(){
    setExerciseLogs(function(current){
      return current.map(function(sets,index){
        if(index!==activeExercise) return sets;
        var last = sets[sets.length-1] || {kg:'',reps:'',rpe:'8'};
        return sets.concat([{kg:last.kg,reps:last.reps,rpe:last.rpe,done:false}]);
      });
    });
  }
  function finishWorkout(){
    var flatSets = exerciseLogs.flat();
    var doneSets = flatSets.filter(function(item){return item.done;});
    var volume = Math.round(flatSets.reduce(function(total,item){ return total + (item.done ? Number(item.kg || 0) * Number(item.reps || 0) : 0); }, 0));
    var sourceLabel = musicSource === 'openMusic' ? '开放曲库' : musicSource === 'appleMusic' ? 'Apple Music 预留' : '本地音频';
    var theme = song.workout || exercise.name;
    var motionType = getReplayMotionType(theme);
    setSetsDone(4);
    setLatestReplay({
      minutes: Math.max(1, Math.round(trackDuration / 60)),
      sets: doneSets.length,
      peakMoment: selectedOpenTrack ? selectedOpenTrack.title + ' ? 高能段落' : selectedAppleTrack ? selectedAppleTrack.title + ' ? 副歌冲刺' : song.title + ' ? 副歌冲刺',
      volume: volume,
      bpm: song.bpm,
      theme: theme,
      source: sourceLabel,
      motionLabel: motionType === 'cardio' ? 'Sprint loop' : motionType === 'recovery' ? 'Recovery flow' : motionType === 'core' ? 'Core control' : 'Strength pulse',
    });
    setRecords(function(current){return {workouts:current.workouts+1,songs:current.songs+1,minutes:current.minutes+Math.round(trackDuration/60)};});
    setTab('records');
  }

  return <SafeAreaView style={[styles.safe, tab==='player' && {backgroundColor:song.colors[1]}]}><StatusBar barStyle="light-content" />
    {tab==='discover' && <ScrollView contentContainerStyle={styles.screen}><View style={styles.header}><View><Text style={styles.eyebrow}>PulseFit</Text><Text style={styles.h1}>让歌曲变成训练</Text></View><AppButton onPress={()=>setTab('player')}>♪</AppButton></View><View style={styles.searchBox}><Text style={styles.searchIcon}>⌕</Text><TextInput value={query} onChangeText={setQuery} style={styles.searchInput} placeholder="搜索歌曲、专辑、歌单" placeholderTextColor="#cfd0d6" /><AppButton onPress={searchSong} kind="solid">搜索</AppButton></View><View style={styles.sourceSwitch}><TouchableOpacity onPress={()=>setMusicSource('local')} style={[styles.sourceButton,musicSource==='local'&&styles.sourceButtonOn]}><Text style={[styles.sourceButtonText,musicSource==='local'&&styles.sourceButtonTextOn]}>本地音乐</Text></TouchableOpacity><TouchableOpacity onPress={()=>setTab('music')} style={[styles.sourceButton,musicSource==='appleMusic'&&styles.sourceButtonOn]}><Text style={[styles.sourceButtonText,musicSource==='appleMusic'&&styles.sourceButtonTextOn]}>Apple Music</Text></TouchableOpacity></View><View style={styles.rowTitle}><Text style={styles.h2}>热门训练歌曲</Text><Text style={styles.muted}>可切换音源</Text></View><View style={styles.albumGrid}>{songs.map(function(item,index){return <AlbumTile key={item.title} song={item} onPress={()=>chooseSong(index)} />;})}</View><View style={styles.miniCard}><View style={[styles.coverSmall,{backgroundColor:song.colors[0]}]}><Text style={styles.coverText}>{song.title.slice(0,2)}</Text></View><View style={styles.flex}><Text style={styles.cardTitle}>{song.title}</Text><Text style={styles.muted}>{song.artist} · {song.bpm} BPM · {song.workout}</Text></View><AppButton onPress={()=>setTab('workout')} kind="solid">开始</AppButton></View></ScrollView>}
    {tab==='player' && <ScrollView contentContainerStyle={styles.screen}><View style={styles.headerCompact}><AppButton onPress={()=>setTab('discover')}>‹</AppButton><View style={styles.flex}><Text style={styles.eyebrow}>{musicSource==='openMusic'?'开放曲库播放':musicSource==='appleMusic'?'Apple Music 兜底播放':'本地音频播放'}</Text><Text style={styles.h1}>{song.mood}</Text></View><AppButton onPress={()=>setFavorites(favorites+1)}>☆</AppButton></View><View style={styles.playerCard}><View style={[styles.coverLarge,{backgroundColor:song.colors[0]}]}><Text style={styles.coverTitle}>{song.title}</Text><Text style={styles.coverArtist}>{song.artist}</Text></View><Text style={styles.trackTitle}>{song.title}</Text><Text style={styles.muted}>{song.artist}</Text><Text style={styles.muted}>{song.bpm} BPM · {formatTime(trackDuration)} · {selectedOpenTrack ? selectedOpenTrack.title + ' / ' + openMusicStatusText[openMusicStatus] : selectedAppleTrack ? selectedAppleTrack.title + ' / ' + appleMusicStatusText[appleMusicStatus] : song.workout}</Text><View style={styles.progressRow}><Text style={styles.time}>{formatTime(currentTime)}</Text><View style={styles.rail}><View style={[styles.fill,{width:String(progress)+'%'}]} /></View><Text style={styles.time}>{formatTime(trackDuration)}</Text></View><View style={styles.transport}><AppButton onPress={()=>chooseSong((songIndex+songs.length-1)%songs.length)}>‹‹</AppButton><AppButton kind="solid" onPress={togglePlayback}>{status?.playing?'Ⅱ':'▶'}</AppButton><AppButton onPress={()=>chooseSong((songIndex+1)%songs.length)}>››</AppButton></View></View><TouchableOpacity onPress={()=>player.seekTo(Math.min(trackDuration, currentTime + 4))} style={styles.lyricsCard}><Text style={styles.muted}>{previousLyric}</Text><Text style={styles.lyricNow}>{currentLyric}</Text><Text style={styles.muted}>{nextLyric}</Text></TouchableOpacity><View style={styles.settings}><View style={styles.settingRow}><Text style={styles.settingText}>动态封面背景</Text><Text style={styles.settingText}>开</Text></View><View style={styles.settingRow}><Text style={styles.settingText}>组间休息歌词</Text><Text style={styles.settingText}>跟随播放</Text></View><View style={styles.settingRow}><Text style={styles.settingText}>音频来源</Text><Text style={styles.settingText}>{musicSource==='openMusic' ? openMusicStatusText[openMusicStatus] : musicSource==='appleMusic' ? appleMusicStatusText[appleMusicStatus] : '多首本地 WAV'}</Text></View></View></ScrollView>}
    {tab==='workout' && <ScrollView contentContainerStyle={[styles.screen,styles.workoutScreen]}>
      <View style={styles.workoutHero}><View><Text style={styles.timer}>{formatTime(Math.max(0, trackDuration-currentTime))}</Text><Text style={styles.workoutTitle}>{song.workout || '训练记录'}</Text><Text style={styles.darkMuted}>当前歌曲：{song.title} · {song.bpm} BPM</Text></View><AppButton onPress={finishWorkout} kind="solid">完成</AppButton></View>
      <View style={styles.segmentControl}>{[['log','记录'],['plan','计划'],['library','动作库']].map(function(item){return <TouchableOpacity key={item[0]} onPress={()=>setWorkoutMode(item[0])} style={[styles.segmentItem,workoutMode===item[0]&&styles.segmentOn]}><Text style={[styles.segmentText,workoutMode===item[0]&&styles.segmentTextOn]}>{item[1]}</Text></TouchableOpacity>;})}</View>
      {workoutMode==='log' && <View>
        <View style={styles.trainingSummary}><View><Text style={styles.darkMuted}>已完成</Text><Text style={styles.summaryNumber}>{completedSets}/{currentSets.length}</Text></View><View><Text style={styles.darkMuted}>训练容量</Text><Text style={styles.summaryNumber}>{Math.round(workoutVolume)}kg</Text></View><View><Text style={styles.darkMuted}>估算 1RM</Text><Text style={styles.summaryNumber}>{estimatedOneRepMax || '--'}kg</Text></View></View>
        <View style={styles.exerciseCard}><View style={styles.exerciseArt}><Text style={styles.exerciseArtText}>{exercise.part}</Text></View><View style={styles.flex}><Text style={styles.darkMuted}>{exercise.equipment}</Text><Text style={styles.exerciseTitle}>{exercise.name}</Text><Text style={styles.darkMuted}>目标：{exercise.target} · 休息 {exercise.rest}s</Text></View></View>
        <View style={styles.coachCard}><Text style={styles.coachTitle}>本组建议</Text><Text style={styles.darkMuted}>{exercise.cue}</Text><Text style={styles.warningText}>常见错误：{exercise.mistake}</Text></View>
        <View style={styles.setHeader}><Text style={styles.setHeaderText}>组</Text><Text style={styles.setHeaderText}>上次</Text><Text style={styles.setHeaderText}>重量</Text><Text style={styles.setHeaderText}>次数</Text><Text style={styles.setHeaderText}>RPE</Text><Text style={styles.setHeaderText}>完成</Text></View>
        {currentSets.map(function(item,index){return <View key={index} style={styles.logSetRow}><Text style={styles.logIndex}>{index+1}</Text><Text style={styles.previousCell}>{index===0?exercise.last:'--'}</Text><TextInput value={String(item.kg)} onChangeText={(value)=>updateSet(activeExercise,index,'kg',value)} keyboardType="decimal-pad" style={styles.logInput}/><TextInput value={String(item.reps)} onChangeText={(value)=>updateSet(activeExercise,index,'reps',value)} keyboardType="number-pad" style={styles.logInput}/><TextInput value={String(item.rpe)} onChangeText={(value)=>updateSet(activeExercise,index,'rpe',value)} keyboardType="decimal-pad" style={styles.rpeInput}/><TouchableOpacity onPress={()=>completeSet(index)} style={[styles.check,item.done&&styles.checkDone]}><Text style={item.done?styles.checkDoneText:styles.darkMuted}>✓</Text></TouchableOpacity></View>;})}
        <View style={styles.actionRow}><TouchableOpacity onPress={addSet} style={styles.secondaryAction}><Text style={styles.secondaryActionText}>+ 加一组</Text></TouchableOpacity><TouchableOpacity onPress={()=>setRestSeconds(exercise.rest)} style={styles.secondaryAction}><Text style={styles.secondaryActionText}>休息 {formatTime(restSeconds)}</Text></TouchableOpacity></View>
        <View style={styles.restCard}><View><Text style={styles.darkMuted}>音乐休息提示</Text><Text style={styles.restTime}>{formatTime(restLeft)}</Text></View><Text style={styles.darkMuted}>{currentLyric}</Text></View>
      </View>}
      {workoutMode==='plan' && <View>{routines.map(function(item,index){return <TouchableOpacity key={item.name} onPress={()=>{setActiveExercise(item.exerciseIndex);chooseSong(item.songIndex);setTab('workout');setWorkoutMode('log');}} style={styles.routineCard}><View><Text style={styles.cardTitle}>{item.name}</Text><Text style={styles.mutedOnLight}>{item.detail}</Text></View><Text style={styles.routineTag}>{item.tag}</Text></TouchableOpacity>;})}<View style={styles.coachCard}><Text style={styles.coachTitle}>下一次训练建议</Text><Text style={styles.darkMuted}>如果哑铃卧推全部完成 10 次，下次主项重量增加 2.5kg；如果 RPE 超过 9，保持重量并减少一组。</Text></View></View>}
      {workoutMode==='library' && <View>{trainingExercises.map(function(item,index){return <TouchableOpacity key={item.id} onPress={()=>{setActiveExercise(index);setWorkoutMode('log');}} style={[styles.moveRow, activeExercise===index&&styles.moveRowActive]}><View style={styles.moveBadge}><Text>{item.part}</Text></View><View style={styles.flex}><Text style={styles.moveTitle}>{item.name}</Text><Text style={styles.darkMuted}>{item.target} · 最佳 {item.best}</Text></View><Text style={styles.darkMuted}>{activeExercise===index?'当前':'选择'}</Text></TouchableOpacity>;})}<View style={styles.coachCard}><Text style={styles.coachTitle}>动作库能力</Text><Text style={styles.darkMuted}>后续可以继续加动作图片、替换同肌群动作、器械筛选和自定义动作。</Text></View></View>}
    </ScrollView>}
    {tab==='records' && <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.headerCompact}><View><Text style={styles.eyebrow}>{'\u8bad\u7ec3\u8bb0\u5f55'}</Text><Text style={styles.h1}>{'\u6700\u8fd1\u5b8c\u6210'}</Text></View></View>
      <ReplayCard replay={latestReplay} />
      <View style={styles.stats}>{[
        {id:'workouts',label:'\u672c\u5468\u8bad\u7ec3',value:records.workouts},
        {id:'songs',label:'\u6b4c\u66f2\u5b8c\u6210',value:records.songs},
        {id:'minutes',label:'\u603b\u65f6\u957f',value:records.minutes},
      ].map(function(item){return <View key={item.id} style={styles.stat}><Text style={styles.muted}>{item.label}</Text><Text style={styles.statNum}>{item.value}</Text></View>;})}</View>
      <View style={styles.chart}>{[48,72,42,85,62,90].map(function(height,index){return <View key={'bar-'+index} style={[styles.bar,{height:String(height)+'%'}]} />})}</View>
      {[
        {id:'latest',title:song.title+' / '+latestReplay.theme+' / '+latestReplay.sets+' \u7ec4'},
        {id:'core',title:'\u6838\u5fc3\u8bad\u7ec3 / 18 \u5206\u949f'},
        {id:'stretch',title:'DeepTalk / \u62c9\u4f38\u653e\u677e / 12 \u5206\u949f'},
      ].map(function(item){return <View key={item.id} style={styles.historyItem}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.muted}>{'\u5df2\u4fdd\u5b58\u52a8\u4f5c\u3001\u6b21\u6570\u3001\u91cd\u91cf\u548c\u6b4c\u66f2\u6bb5\u843d\u6620\u5c04\u3002'}</Text></View>;})}</ScrollView>}
    {tab==='music' && <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.headerCompact}><View style={styles.flex}><Text style={styles.eyebrow}>音乐来源</Text><Text style={styles.h1}>开放曲库</Text><Text style={styles.muted}>免费搜索并播放完整在线音乐；失败时自动回到本地音频。</Text></View><AppButton onPress={()=>searchOpenMusic()} kind="solid">搜</AppButton></View>
      <View style={styles.appleHero}><View><Text style={styles.appleHeroTitle}>OpenMusic Provider</Text><Text style={styles.appleHeroText}>{openMusicStatusText[openMusicStatus]}</Text><Text style={styles.appleHeroMeta}>Internet Archive：无需密钥 · Jamendo：预留 client_id</Text></View><TouchableOpacity onPress={()=>searchOpenMusic()} style={styles.connectButton}><Text style={styles.connectButtonText}>搜索</Text></TouchableOpacity></View>
      <View style={styles.sourceSwitch}><TouchableOpacity onPress={()=>{setMusicSource('local');setOpenMusicStatus('fallbackLocal');}} style={[styles.sourceButton,musicSource==='local'&&styles.sourceButtonOn]}><Text style={[styles.sourceButtonText,musicSource==='local'&&styles.sourceButtonTextOn]}>本地</Text></TouchableOpacity><TouchableOpacity onPress={()=>setMusicSource('appleMusic')} style={[styles.sourceButton,musicSource==='appleMusic'&&styles.sourceButtonOn]}><Text style={[styles.sourceButtonText,musicSource==='appleMusic'&&styles.sourceButtonTextOn]}>Apple 预留</Text></TouchableOpacity><TouchableOpacity onPress={()=>{setMusicSource('openMusic');searchOpenMusic();}} style={[styles.sourceButton,musicSource==='openMusic'&&styles.sourceButtonOn]}><Text style={[styles.sourceButtonText,musicSource==='openMusic'&&styles.sourceButtonTextOn]}>开放曲库</Text></TouchableOpacity></View>
      <View style={styles.searchBox}><Text style={styles.searchIcon}>⌕</Text><TextInput value={openQuery} onChangeText={setOpenQuery} style={styles.searchInput} placeholder="electronic / workout / rock" placeholderTextColor="#cfd0d6" /><AppButton onPress={()=>searchOpenMusic()} kind="solid">搜索</AppButton></View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroller}>{appleCategories.map(function(item){return <TouchableOpacity key={item} onPress={()=>{setOpenCategory(item);searchOpenMusic(item);}} style={[styles.categoryChip,openCategory===item&&styles.categoryChipOn]}><Text style={[styles.categoryText,openCategory===item&&styles.categoryTextOn]}>{item}</Text></TouchableOpacity>;})}</ScrollView>
      <View style={styles.infoCard}><Text style={styles.cardTitle}>完整音乐播放</Text><Text style={styles.muted}>开放曲库结果会使用远程音频流直接播放完整歌曲，不需要下载导入。部分 Archive 文件较老，加载可能需要几秒；失败时会自动使用本地 demo 音频。</Text></View>
      <View style={styles.rowTitle}><Text style={styles.h2}>开放曲库结果</Text><Text style={styles.muted}>{openResults.length} 首</Text></View>
      {openResults.map(function(item){return <TouchableOpacity key={item.id} onPress={()=>selectOpenMusicTrack(item)} style={styles.appleResult}><View style={[styles.coverSmall,{backgroundColor:songs[item.localSongIndex || 0].colors[0]}]}><Text style={styles.coverText}>{item.source==='internetArchive'?'IA':item.source==='openCurated'?'OP':'JM'}</Text></View><View style={styles.flex}><View style={styles.resultTitleRow}><Text style={styles.cardTitle}>{item.title}</Text><Text style={styles.categoryPill}>{item.category}</Text></View><Text style={styles.muted}>{item.artist} · {item.album}</Text><Text style={styles.matchText}>{item.match}</Text><Text style={styles.muted}>{item.streamUrl?'完整在线音频 · '+item.source:item.reason}</Text></View><View style={styles.playPreview}><Text style={styles.playPreviewText}>播放</Text></View></TouchableOpacity>;})}
      <View style={styles.providerCard}><View style={styles.providerBadge}><Text style={styles.providerBadgeText}>OPEN</Text></View><View style={styles.flex}><Text style={styles.cardTitle}>Provider 状态</Text><Text style={styles.muted}>当前：{musicSource==='openMusic'?'OpenMusicProvider':'Local/Apple reserved'}</Text><Text style={styles.muted}>Jamendo Client ID：{openMusicSetup.jamendoClientId ? '已配置' : '未配置，先用 Internet Archive'}</Text></View></View>
    </ScrollView>}
    {tab==='profile' && <ScrollView contentContainerStyle={styles.screen}><View style={styles.profileHead}><View style={styles.avatar}><Text style={styles.avatarText}>PF</Text></View><View style={styles.flex}><Text style={styles.eyebrow}>我的</Text><Text style={styles.h1}>音乐授权已连接</Text><Text style={styles.muted}>训练偏好：增肌 · 节奏感强 · 中文界面</Text></View></View><View style={styles.settings}>{[['音乐来源',musicSource==='openMusic'?'开放曲库':musicSource==='appleMusic'?'Apple Music':'本地音乐'],['开放曲库',openMusicStatusText[openMusicStatus]],['Apple Music',appleMusicStatusText[appleMusicStatus]],['收藏训练歌单',favorites]].map(function(item){return <View key={item[0]} style={styles.settingRow}><Text style={styles.settingText}>{item[0]}</Text><Text style={styles.settingText}>{item[1]}</Text></View>;})}</View></ScrollView>}
    <View style={styles.tabBar}>{tabs.map(function(item){return <TouchableOpacity key={item[0]} onPress={()=>setTab(item[0])} style={[styles.tab,tab===item[0]&&styles.tabOn]}><Text style={[styles.tabText,tab===item[0]&&styles.tabTextOn]}>{item[1]}</Text></TouchableOpacity>;})}</View>
  </SafeAreaView>;
}

const styles=StyleSheet.create({svgPoseLayer:{position:'absolute',left:0,right:0,top:0,bottom:0},
motionStage:{height:240,borderRadius:8,overflow:'hidden',backgroundColor:'#141823',alignItems:'center',justifyContent:'center',marginBottom:14},motionAura:{position:'absolute',width:190,height:190,borderRadius:95,backgroundColor:'rgba(112,230,255,.28)'},motionGridLineA:{position:'absolute',left:26,top:38,width:105,height:2,borderRadius:2,backgroundColor:'rgba(112,230,255,.45)'},motionGridLineB:{position:'absolute',right:28,top:76,width:78,height:2,borderRadius:2,backgroundColor:'rgba(255,255,255,.22)'},motionFloor:{position:'absolute',left:44,right:44,bottom:48,height:3,borderRadius:3,backgroundColor:'rgba(255,111,174,.55)'},motionScene:{position:'absolute',width:260,height:170,left:38,top:34},motionLimb:{position:'absolute',width:16,height:74,borderRadius:9,backgroundColor:'#70e6ff'},motionHead:{position:'absolute',width:34,height:34,borderRadius:17,backgroundColor:'#f6f1ff',zIndex:8},motionTorso:{position:'absolute',borderRadius:24,backgroundColor:'#ffffff',zIndex:5},benchPad:{position:'absolute',left:42,top:124,width:170,height:14,borderRadius:8,backgroundColor:'rgba(255,255,255,.32)'},benchLegA:{position:'absolute',left:66,top:136,width:7,height:34,borderRadius:4,backgroundColor:'rgba(255,255,255,.22)'},benchLegB:{position:'absolute',left:184,top:136,width:7,height:34,borderRadius:4,backgroundColor:'rgba(255,255,255,.22)'},benchHead:{left:48,top:83},benchTorso:{left:82,top:102,width:94,height:34,transform:[{rotate:'3deg'}]},benchUpperArmA:{left:126,top:70,height:64,backgroundColor:'#7ae7ff'},benchUpperArmB:{left:154,top:70,height:64,backgroundColor:'#58d8ef'},benchForearmA:{left:132,top:40,height:58,backgroundColor:'#7ae7ff'},benchForearmB:{left:160,top:40,height:58,backgroundColor:'#58d8ef'},barbell:{position:'absolute',left:104,top:36,width:122,height:6,borderRadius:4,backgroundColor:'#dfe7f3',zIndex:10},plateLeft:{position:'absolute',left:-12,top:-8,width:12,height:22,borderRadius:5,backgroundColor:'#ff6fae'},plateRight:{position:'absolute',right:-12,top:-8,width:12,height:22,borderRadius:5,backgroundColor:'#ff6fae'},benchThigh:{left:154,top:132,width:18,height:62,backgroundColor:'#ff6fae',transform:[{rotate:'68deg'}]},benchShin:{left:204,top:136,width:18,height:48,backgroundColor:'#ec4f91',transform:[{rotate:'-10deg'}]},runHead:{left:116,top:20},runTorso:{left:102,top:55,width:52,height:68,transform:[{rotate:'-12deg'}]},runArmA:{left:88,top:62,backgroundColor:'#7ae7ff'},runArmB:{left:148,top:62,backgroundColor:'#55d4ec'},runLegA:{left:110,top:116,height:78,backgroundColor:'#ff6fae'},runLegB:{left:140,top:114,height:78,backgroundColor:'#ec4f91'},speedTrailA:{position:'absolute',left:26,top:88,width:52,height:4,borderRadius:2,backgroundColor:'rgba(112,230,255,.52)'},speedTrailB:{position:'absolute',left:16,top:112,width:72,height:4,borderRadius:2,backgroundColor:'rgba(255,111,174,.38)'},stretchHead:{left:116,top:18},stretchTorso:{left:104,top:54,width:50,height:78},stretchArmReach:{left:126,top:42,height:88,backgroundColor:'#7ae7ff'},stretchArmBack:{left:90,top:70,height:66,backgroundColor:'#55d4ec',transform:[{rotate:'45deg'}]},stretchLegA:{left:112,top:124,height:74,backgroundColor:'#ff6fae',transform:[{rotate:'8deg'}]},stretchLegB:{left:146,top:126,height:70,backgroundColor:'#ec4f91',transform:[{rotate:'-14deg'}]},breathHalo:{position:'absolute',left:76,top:24,width:126,height:126,borderRadius:63,borderWidth:1,borderColor:'rgba(112,230,255,.32)'},plankHead:{left:54,top:83},plankTorso:{left:88,top:94,width:110,height:32,transform:[{rotate:'4deg'}]},plankArmA:{left:78,top:110,height:54,backgroundColor:'#7ae7ff',transform:[{rotate:'26deg'}]},plankArmB:{left:104,top:112,height:54,backgroundColor:'#55d4ec',transform:[{rotate:'22deg'}]},plankLegA:{left:188,top:100,height:78,backgroundColor:'#ff6fae',transform:[{rotate:'72deg'}]},plankLegB:{left:200,top:116,height:66,backgroundColor:'#ec4f91',transform:[{rotate:'78deg'}]},coreLine:{position:'absolute',left:86,top:88,width:126,height:2,borderRadius:2,backgroundColor:'rgba(112,230,255,.7)'},replayCard:{borderRadius:8,backgroundColor:'#0b0d13',padding:16,marginBottom:14,borderWidth:1,borderColor:'rgba(255,255,255,.12)'},replayTop:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:12},replayEyebrow:{color:'rgba(255,255,255,.58)',fontSize:12,fontWeight:'900',letterSpacing:0},replayTitle:{color:'#fff',fontSize:25,fontWeight:'900',marginTop:4},replayBadge:{color:'#0b0d13',backgroundColor:'#70e6ff',paddingHorizontal:10,paddingVertical:6,borderRadius:8,fontWeight:'900'},figureStage_old:{display:'none'},figureGlow_old:{display:'none'},rhythmLineOne:{position:'absolute',left:24,top:34,width:80,height:3,borderRadius:2,backgroundColor:'rgba(112,230,255,.55)'},rhythmLineTwo:{position:'absolute',right:28,top:72,width:58,height:3,borderRadius:2,backgroundColor:'rgba(255,255,255,.28)'},rhythmLineThree:{position:'absolute',left:42,bottom:44,width:120,height:3,borderRadius:2,backgroundColor:'rgba(255,79,154,.5)'},figureBodyWrap_old:{display:'none'},figureHead:{position:'absolute',top:4,width:34,height:34,borderRadius:17,backgroundColor:'#f7f0ff',zIndex:5},figureNeck:{position:'absolute',top:36,width:16,height:18,borderRadius:8,backgroundColor:'#d9c9ff',zIndex:4},figureTorso:{position:'absolute',top:48,width:54,height:72,borderRadius:24,backgroundColor:'#ffffff',zIndex:3},figureArm:{position:'absolute',top:56,width:16,height:72,borderRadius:8,backgroundColor:'#70e6ff',zIndex:2},figureArmLeft:{left:20},figureArmRight:{right:20},figureLeg:{position:'absolute',top:112,width:18,height:72,borderRadius:9,backgroundColor:'#ff6fae',zIndex:1},figureLegLeft:{left:42},figureLegRight:{right:42},figureShadow:{position:'absolute',bottom:38,width:118,height:18,borderRadius:18,backgroundColor:'rgba(0,0,0,.36)'},figureCaption:{position:'absolute',bottom:12,color:'rgba(255,255,255,.68)',fontWeight:'900'},replayMetricGrid:{flexDirection:'row',gap:10,marginBottom:12},replayMetric:{flex:1,borderRadius:8,backgroundColor:'rgba(255,255,255,.08)',padding:12},replayMetricValue:{color:'#fff',fontSize:23,fontWeight:'900'},replayMetricLabel:{color:'rgba(255,255,255,.58)',fontWeight:'800',marginTop:3},replayInsight:{borderRadius:8,backgroundColor:'rgba(112,230,255,.12)',padding:12,marginBottom:10},replayInsightTitle:{color:'#70e6ff',fontWeight:'900',marginBottom:4},replayInsightText:{color:'#fff',fontWeight:'900',fontSize:16},replayTags:{flexDirection:'row',flexWrap:'wrap',gap:8},replayTag:{color:'#fff',backgroundColor:'rgba(255,255,255,.12)',paddingHorizontal:10,paddingVertical:6,borderRadius:8,fontWeight:'800'},safe:{flex:1,backgroundColor:'#151821'},screen:{paddingTop:58,paddingHorizontal:20,paddingBottom:102},header:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:18},headerCompact:{flexDirection:'row',alignItems:'center',gap:14,marginBottom:18},eyebrow:{color:'rgba(255,255,255,.62)',fontSize:12,fontWeight:'800',marginBottom:4},h1:{color:'#fff',fontSize:28,fontWeight:'900',lineHeight:32},h2:{color:'#fff',fontSize:18,fontWeight:'900'},button:{minWidth:46,height:46,borderRadius:23,borderWidth:1,borderColor:'rgba(255,255,255,.22)',alignItems:'center',justifyContent:'center',paddingHorizontal:12,backgroundColor:'rgba(255,255,255,.14)'},solidButton:{backgroundColor:'#fff',borderColor:'#fff'},buttonText:{color:'#fff',fontWeight:'900',fontSize:18},solidButtonText:{color:'#151821'},searchBox:{flexDirection:'row',alignItems:'center',gap:9,padding:12,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.22)',backgroundColor:'rgba(255,255,255,.14)',marginBottom:22},searchIcon:{color:'#fff',fontSize:22},searchInput:{flex:1,color:'#fff',fontSize:18,fontWeight:'800'},rowTitle:{flexDirection:'row',justifyContent:'space-between',alignItems:'baseline',marginBottom:12},muted:{color:'rgba(255,255,255,.68)'},albumGrid:{flexDirection:'row',flexWrap:'wrap',gap:12},album:{width:'30.9%',height:114,borderRadius:8,overflow:'hidden',justifyContent:'flex-end',padding:9},albumGlow:{position:'absolute',width:80,height:80,borderRadius:40,right:-20,top:-18,opacity:.62},albumTitle:{color:'#fff',fontSize:12,fontWeight:'900'},miniCard:{flexDirection:'row',alignItems:'center',gap:12,marginTop:18,padding:12,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)'},coverSmall:{width:64,height:64,borderRadius:8,alignItems:'center',justifyContent:'center'},coverText:{color:'#fff',fontSize:22,fontWeight:'900'},flex:{flex:1},cardTitle:{color:'#fff',fontSize:17,fontWeight:'900',marginBottom:6},playerCard:{padding:14,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',alignItems:'center'},coverLarge:{width:190,height:190,borderRadius:8,alignItems:'center',justifyContent:'center',marginBottom:14,padding:18},coverTitle:{color:'#fff',fontSize:28,fontWeight:'900',textAlign:'center'},coverArtist:{color:'rgba(255,255,255,.78)',marginTop:8},trackTitle:{color:'#fff',fontSize:24,fontWeight:'900',marginBottom:4},progressRow:{flexDirection:'row',alignItems:'center',gap:10,marginVertical:18},time:{color:'#fff',fontSize:12,fontWeight:'800'},rail:{flex:1,height:6,borderRadius:999,backgroundColor:'rgba(255,255,255,.22)',overflow:'hidden'},fill:{height:'100%',borderRadius:999,backgroundColor:'#fff'},transport:{flexDirection:'row',gap:22,alignItems:'center'},lyricsCard:{marginTop:14,padding:22,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',alignItems:'center'},lyricNow:{color:'#fff',fontSize:21,fontWeight:'900',marginVertical:10,textAlign:'center'},settings:{gap:10,marginTop:14},settingRow:{minHeight:56,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',paddingHorizontal:15,flexDirection:'row',alignItems:'center',justifyContent:'space-between'},settingText:{color:'#fff',fontWeight:'800'},workoutScreen:{backgroundColor:'#f8b2d0'},workoutHero:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:18},timer:{color:'#181621',fontSize:31,fontWeight:'900'},workoutTitle:{color:'#181621',fontSize:26,fontWeight:'900'},exerciseCard:{flexDirection:'row',gap:14,padding:14,borderRadius:8,backgroundColor:'rgba(255,255,255,.62)',marginBottom:12},exerciseArt:{width:96,height:82,borderRadius:8,backgroundColor:'#fff2fb',alignItems:'center',justifyContent:'center'},exerciseArtText:{color:'#202a44',fontSize:28,fontWeight:'900'},darkMuted:{color:'rgba(25,23,34,.65)'},exerciseTitle:{color:'#191722',fontSize:22,fontWeight:'900',marginVertical:6},setRow:{flexDirection:'row',gap:8,marginBottom:8},setCell:{width:34,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',color:'#1b1821',textAlign:'center',textAlignVertical:'center',fontWeight:'900'},setInput:{flex:1,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',color:'#1b1821',textAlign:'center',textAlignVertical:'center'},check:{width:42,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',alignItems:'center',justifyContent:'center'},checkDone:{backgroundColor:'#1c1f27'},checkDoneText:{color:'#fff',fontWeight:'900'},restCard:{flexDirection:'row',justifyContent:'space-between',gap:12,padding:14,borderRadius:8,backgroundColor:'rgba(255,255,255,.48)',marginVertical:12},restTime:{color:'#191722',fontSize:24,fontWeight:'900'},moveRow:{flexDirection:'row',alignItems:'center',gap:11,padding:12,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',marginBottom:10},moveBadge:{width:54,height:54,borderRadius:8,backgroundColor:'rgba(255,255,255,.78)',alignItems:'center',justifyContent:'center'},moveTitle:{color:'#191722',fontSize:17,fontWeight:'900'},stats:{flexDirection:'row',gap:10,marginBottom:12},stat:{flex:1,padding:13,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)'},statNum:{color:'#fff',fontSize:26,fontWeight:'900',marginTop:7},chart:{height:170,flexDirection:'row',alignItems:'flex-end',gap:10,padding:14,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',marginBottom:12},bar:{flex:1,borderTopLeftRadius:8,borderTopRightRadius:8,backgroundColor:'#70e6ff'},historyItem:{padding:14,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',marginBottom:10},profileHead:{flexDirection:'row',gap:14,alignItems:'center',marginBottom:18},avatar:{width:64,height:64,borderRadius:32,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},avatarText:{color:'#171923',fontWeight:'900'},appleHero:{padding:16,borderRadius:8,backgroundColor:'#fa2d55',marginBottom:12,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12},appleHeroTitle:{color:'#fff',fontSize:20,fontWeight:'900'},appleHeroText:{color:'rgba(255,255,255,.86)',marginTop:6,fontWeight:'800'},appleHeroMeta:{color:'rgba(255,255,255,.72)',marginTop:4},connectButton:{height:44,paddingHorizontal:16,borderRadius:8,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},connectButtonText:{color:'#151821',fontWeight:'900'},categoryScroller:{marginBottom:12},categoryChip:{height:36,paddingHorizontal:14,borderRadius:18,borderWidth:1,borderColor:'rgba(255,255,255,.22)',alignItems:'center',justifyContent:'center',marginRight:8},categoryChipOn:{backgroundColor:'#fff',borderColor:'#fff'},categoryText:{color:'rgba(255,255,255,.72)',fontWeight:'900'},categoryTextOn:{color:'#151821'},resultTitleRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8},categoryPill:{color:'#fff',fontSize:11,fontWeight:'900',backgroundColor:'rgba(255,255,255,.18)',paddingHorizontal:8,paddingVertical:4,borderRadius:8},matchText:{color:'#fff',fontWeight:'900',marginBottom:4},playPreview:{height:42,paddingHorizontal:10,borderRadius:8,backgroundColor:'#fff',alignItems:'center',justifyContent:'center'},playPreviewText:{color:'#151821',fontWeight:'900'},sourceSwitch:{flexDirection:'row',gap:8,padding:6,borderRadius:8,backgroundColor:'rgba(255,255,255,.13)',marginBottom:14},sourceButton:{flex:1,height:42,borderRadius:8,alignItems:'center',justifyContent:'center'},sourceButtonOn:{backgroundColor:'#fff'},sourceButtonText:{color:'rgba(255,255,255,.68)',fontWeight:'900'},sourceButtonTextOn:{color:'#151821'},providerCard:{flexDirection:'row',alignItems:'center',gap:12,padding:14,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',marginBottom:12},providerBadge:{width:54,height:54,borderRadius:12,backgroundColor:'#fa2d55',alignItems:'center',justifyContent:'center'},providerBadgeText:{color:'#fff',fontWeight:'900'},infoCard:{padding:14,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',marginBottom:12},appleResult:{flexDirection:'row',alignItems:'center',gap:12,padding:12,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.19)',backgroundColor:'rgba(255,255,255,.13)',marginBottom:10},segmentControl:{flexDirection:'row',gap:6,padding:6,borderRadius:8,backgroundColor:'rgba(255,255,255,.45)',marginBottom:12},segmentItem:{flex:1,height:40,borderRadius:8,alignItems:'center',justifyContent:'center'},segmentOn:{backgroundColor:'#191722'},segmentText:{color:'rgba(25,23,34,.65)',fontWeight:'900'},segmentTextOn:{color:'#fff'},trainingSummary:{flexDirection:'row',gap:10,marginBottom:12},summaryNumber:{color:'#191722',fontSize:22,fontWeight:'900',marginTop:4},coachCard:{padding:14,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',marginBottom:12},coachTitle:{color:'#191722',fontSize:16,fontWeight:'900',marginBottom:6},warningText:{color:'#8a3145',marginTop:6,fontWeight:'700'},setHeader:{flexDirection:'row',gap:6,marginBottom:6,alignItems:'center'},setHeaderText:{flex:1,color:'rgba(25,23,34,.65)',fontSize:12,fontWeight:'900',textAlign:'center'},logSetRow:{flexDirection:'row',gap:6,marginBottom:8,alignItems:'center'},logIndex:{width:26,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',color:'#1b1821',textAlign:'center',textAlignVertical:'center',fontWeight:'900'},previousCell:{flex:1.2,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.38)',color:'rgba(25,23,34,.65)',fontSize:12,textAlign:'center',textAlignVertical:'center'},logInput:{flex:1,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.72)',color:'#1b1821',textAlign:'center',fontWeight:'800'},rpeInput:{flex:.8,height:42,borderRadius:8,backgroundColor:'rgba(255,255,255,.72)',color:'#1b1821',textAlign:'center',fontWeight:'800'},actionRow:{flexDirection:'row',gap:10,marginVertical:4},secondaryAction:{flex:1,height:46,borderRadius:8,backgroundColor:'#191722',alignItems:'center',justifyContent:'center'},secondaryActionText:{color:'#fff',fontWeight:'900'},routineCard:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12,padding:14,borderRadius:8,backgroundColor:'rgba(255,255,255,.55)',marginBottom:10},routineTag:{color:'#191722',fontWeight:'900'},mutedOnLight:{color:'rgba(25,23,34,.65)'},moveRowActive:{borderWidth:2,borderColor:'#191722'},tabBar:{position:'absolute',left:12,right:12,bottom:12,flexDirection:'row',gap:6,padding:8,borderRadius:8,borderWidth:1,borderColor:'rgba(255,255,255,.16)',backgroundColor:'rgba(5,6,7,.84)'},tab:{flex:1,height:44,borderRadius:8,alignItems:'center',justifyContent:'center'},tabOn:{backgroundColor:'#fff'},tabText:{color:'rgba(255,255,255,.62)',fontWeight:'900'},tabTextOn:{color:'#151821'}});
