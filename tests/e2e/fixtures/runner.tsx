import { createRoot } from 'react-dom/client'
import { AssessmentRunner } from '../../../components/tests/assessment-runner'
import { exploration, professional } from '../../fixtures/assessment'
import '../../../app/tests/tests.css'

const assessment = new URLSearchParams(window.location.search).has('professional') ? professional : exploration
createRoot(document.getElementById('root')!).render(<main><h1>{assessment.title}</h1><AssessmentRunner assessment={assessment} /></main>)
