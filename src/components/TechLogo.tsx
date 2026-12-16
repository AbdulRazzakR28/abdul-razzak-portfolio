import {FileSearch,MessageCircleQuestion,FileText,ListChecks,ShieldCheck,Route,Workflow,ScanSearch,Network,Users,TrendingUp,Cloud,Braces,Database,Layers,Sparkles,RefreshCw,CalendarDays,ListFilter,MessagesSquare,Handshake,Rocket,Infinity as Cycle,ClipboardCheck,History,UserCheck,Plug,Smartphone,Bug,Drama,type LucideIcon} from 'lucide-react'

const icons:Record<string,LucideIcon>={
 'Requirements Analysis':FileSearch,'Requirement Clarification':MessageCircleQuestion,
 'Functional Requirement Documentation':FileText,'Acceptance Criteria':ListChecks,
 'Business Rules & Validations':ShieldCheck,'User / Process Flows':Route,
 'Workflow Analysis':Workflow,'Gap & Edge-Case Identification':ScanSearch,
 'Dependency Identification':Network,'Stakeholder Collaboration':Users,'Process Improvement':TrendingUp,
 'B2B SaaS':Cloud,'REST APIs':Braces,'Data Validation':Database,
 'Frontend–Backend–API–Database Interactions':Layers,ChatGPT:Sparkles,
 'Agile / Scrum':RefreshCw,'Sprint Planning':CalendarDays,'Backlog Grooming':ListFilter,
 'Sprint Ceremonies':MessagesSquare,'Cross-functional Collaboration':Handshake,'Release Readiness':Rocket,
 'SDLC / STLC':Cycle,'Functional Testing':ClipboardCheck,'Regression Testing':History,
 'UAT Testing':UserCheck,'API Testing':Plug,'Mobile Testing':Smartphone,'Defect Management':Bug,
 'Playwright (upskilling)':Drama
}
const BRAND:Record<string,[string,string]>={Postman:['postman','FF6C37'],Swagger:['swagger','85EA2D'],PostgreSQL:['postgresql','4169E1'],Grafana:['grafana','F46800'],JIRA:['jira','0052CC'],Supabase:['supabase','3FCF8E'],'Git / GitHub':['github','181717'],Claude:['claude','D97757'],'GitHub Copilot':['githubcopilot','000000'],'Cursor AI':['cursor','000000'],'JavaScript (upskilling)':['javascript','F7DF1E'],React:['react','61DAFB'],MQTT:['mqtt','660066'],ADB:['android','3DDC84']};
export const isBrand=(name:string)=>name in BRAND;
export function TechLogo({name,small=false}:{name:string;small?:boolean}){const brand=BRAND[name];if(brand)return <span aria-hidden="true" className={'tech-logo '+(small?'tiny':'')} style={{backgroundColor:'#'+brand[1],maskImage:`url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logos/${brand[0]}.svg)`,WebkitMaskImage:`url(${process.env.NEXT_PUBLIC_BASE_PATH || ''}/logos/${brand[0]}.svg)`}}/>;
 const Icon=icons[name] || FileText
 return <span aria-hidden="true" className={'concept-logo '+(small?'tiny':'')}><Icon strokeWidth={1.7}/></span>
}
