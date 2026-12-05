import subprocess
from pathlib import Path
import re

p = Path('features/tour/VillageTour.tsx')
s = subprocess.check_output(['git', '-C', 'E:\\Hue', 'show', 'HEAD:frontend/features/tour/VillageTour.tsx']).decode('utf-8')

# Shared imports
s = s.replace('import { ArrowLeft, Hand, X,', 'import { X,')
s = s.replace('import { useLanguage } from "@/context/LanguageContext";', 'import { useLanguage } from "@/context/LanguageContext";\nimport Navbar from "@/components/Navbar";\nimport SiteBackground from "@/components/SiteBackground";')
s = s.replace('    const { language, setLanguage } = useLanguage();', '    const { language } = useLanguage();')

# Sign cleanup inside this page
s = s.replace('    const lang: LangKey = language === "vi" || language === "sign" ? "vi" : "en";\n    const isSign = language === "sign";\n    const canUseRealAudio = Boolean(scene.audioUrl) && lang === "vi" && !isSign;', '    const lang: LangKey = language === "vi" ? "vi" : "en";\n    const canUseRealAudio = Boolean(scene.audioUrl) && lang === "vi";')

start = s.find('    const handleSignToggle = () => {')
end = s.find('    const handleSpeak = () => {', start)
if start >= 0 and end >= 0:
    s = s[:start] + s[end:]

s = s.replace('        const text = isSign ? scene.signGreeting.replace(/\\n/g, ". ") : scene.greeting[lang];', '        const text = scene.greeting[lang];')
s = s.replace('    const currentLang = language === "sign" ? "sign" : language === "vi" ? "vi" : "en";', '    const currentLang = language === "vi" ? "vi" : "en";')
s = re.sub(r'\n\s*sign:\s*\{[^\n]*\},?', '', s)
s = re.sub(r', signBtn: "[^"]*"', '', s)

# Remove sign banner and sign bubble branches
banner = '''                {isSign && (
                    <div className="absolute top-0 left-0 right-0 flex items-center justify-center py-2 bg-green-900/60 backdrop-blur-sm z-20">
                        <span className="text-green-200 text-sm font-medium">🤟 Ngôn ngữ ký hiệu đang bật</span>
                    </div>
                )}
'''
s = s.replace(banner, '')
s = s.replace('className={`absolute bottom-full mb-4 left-0 rounded-2xl shadow-2xl z-30 ${isSign ? "bg-gray-950 text-white border-2 border-green-500" : "bg-white text-stone-900 border border-amber-200 shadow-lg"}`}', 'className="absolute bottom-full mb-4 left-0 rounded-2xl shadow-2xl z-30 bg-white text-stone-900 border border-amber-200 shadow-lg"')
s = s.replace('''                                {isSign ? (
                                    <pre className="text-sm leading-relaxed whitespace-pre-wrap font-sans text-green-300">{scene.signGreeting}</pre>
                                ) : (
                                    <p className="text-sm leading-relaxed text-stone-700" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{scene.greeting[lang]}</p>
                                )}''', '''                                <p className="text-sm leading-relaxed text-stone-700" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{scene.greeting[lang]}</p>''')

# Replace old header only
header_start = s.find('            <header className="relative py-5')
scene_start = s.find('            <div className="relative w-full overflow-hidden"', header_start)
if header_start >= 0 and scene_start >= 0:
    pill = '''            <Navbar
                variant="village"
                villageName={village.name[lang].normalize('NFC')}
                artisanName={village.artisan.name}
                artisanAge={village.artisan.age}
                backLabel={copy.back}
                onBack={() => router.push("/home")}
            />

'''
    s = s[:header_start] + pill + s[scene_start:].replace('            <div className="relative w-full overflow-hidden"', '            <div className="relative mt-[92px] w-full overflow-hidden sm:mt-[100px]"', 1)

# Shared dark root and fixed background
old_root = '        <div className="relative min-h-screen bg-gradient-to-b from-[#FDF8F0] to-[#F7ECD9] text-stone-900"'
new_root = '        <div className="relative min-h-screen overflow-x-hidden bg-[#0E0602] text-white selection:bg-amber-500 selection:text-stone-950"'
s = s.replace(old_root, new_root)
needle = new_root + ' style={{ fontFamily: "\'Cormorant Garamond\', serif" }}>\n'
s = s.replace(needle, needle + '            <SiteBackground imageOpacity={0.12} topGlowWidth={1100} />\n', 1)

# Keep overlays above navbar
s = s.replace('className="fixed inset-0 z-50', 'className="fixed inset-0 z-[90]')

p.write_text(s, encoding='utf-8')
print('safe VillageTour restored')

