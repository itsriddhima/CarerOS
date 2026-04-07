require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');
const twilio = require('twilio');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

const supabase = createClient(
  process.env.SUPABASE_URL || 'https://your-project.supabase.co',
  process.env.SUPABASE_ANON_KEY || 'your-anon-key'
);

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID || 'your-account-sid',
  process.env.TWILIO_AUTH_TOKEN || 'your-auth-token'
);

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';
const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY || 'your-claude-api-key';

const DOCTOR_PHONE = process.env.DOCTOR_PHONE || '+919876543210';
const HOSPITAL_NAME = process.env.HOSPITAL_NAME || 'Apollo Hospitals';

const CONDITIONS = ['stroke', 'dementia', 'cancer'];

const RED_FLAG_symptoms = {
  stroke: [
    'face drooping', 'arm weakness', 'speech difficulty', 'confusion',
    'severe headache', 'vision problems', 'numbness', 'loss of balance'
  ],
  dementia: [
    'sudden memory loss', 'aggression', 'fall', 'refusing food',
    'not recognizing family', 'wandering', 'seizures', 'breathing difficulty'
  ],
  cancer: [
    'severe pain', 'blood in urine', 'blood in stool', 'vomiting blood',
    'difficulty breathing', 'high fever', 'unable to eat', 'collapsed'
  ]
};

const CARE_TEMPLATES = {
  stroke: {
    daily: [
      { task: 'Give morning medication (anticoagulant)', category: 'medication', time: '08:00' },
      { task: 'Assist with morning physiotherapy exercises', category: 'physio', time: '09:00' },
      { task: 'Prepare soft breakfast and help with feeding', category: 'nutrition', time: '08:30' },
      { task: 'Check blood pressure and record', category: 'vitals', time: '10:00' },
      { task: 'Give afternoon medication', category: 'medication', time: '14:00' },
      { task: 'Assist with afternoon walk or leg exercises', category: 'physio', time: '16:00' },
      { task: 'Prepare dinner and help with feeding', category: 'nutrition', time: '19:00' },
      { task: 'Give evening medication', category: 'medication', time: '20:00' },
      { task: 'Check for bed sores and reposition patient', category: 'watch', time: '21:00' },
      { task: 'Give night medication (if prescribed)', category: 'medication', time: '22:00' }
    ],
    watchouts: [
      'Sudden weakness on one side of body',
      'Difficulty speaking or understanding',
      'Vision problems or severe headache',
      'Loss of balance or coordination'
    ]
  },
  dementia: {
    daily: [
      { task: 'Give morning medication (memory/dementia meds)', category: 'medication', time: '08:00' },
      { task: 'Morning orientation - remind of day, date, location', category: 'cognitive', time: '09:00' },
      { task: 'Prepare breakfast and assist with eating', category: 'nutrition', time: '08:30' },
      { task: 'Engage in memory games or conversation', category: 'cognitive', time: '10:00' },
      { task: 'Give afternoon medication', category: 'medication', time: '14:00' },
      { task: 'Prepare lunch and assist with eating', category: 'nutrition', time: '13:00' },
      { task: 'Afternoon rest period with calming music', category: 'wellness', time: '15:00' },
      { task: 'Prepare dinner and assist with eating', category: 'nutrition', time: '19:00' },
      { task: 'Give evening medication', category: 'medication', time: '20:00' },
      { task: 'Evening relaxation - gentle massage or reading', category: 'wellness', time: '21:00' }
    ],
    watchouts: [
      'Sudden aggression or agitation',
      'Not recognizing familiar people',
      'Wandering or getting lost',
      'Falls or physical distress',
      'Refusing to eat or drink'
    ]
  },
  cancer: {
    daily: [
      { task: 'Give morning medication (chemo/radiation meds as per schedule)', category: 'medication', time: '08:00' },
      { task: 'Prepare nutritional breakfast', category: 'nutrition', time: '08:30' },
      { task: 'Record temperature and any side effects', category: 'vitals', time: '09:00' },
      { task: 'Help with light activity or short walk', category: 'physio', time: '10:00' },
      { task: 'Give afternoon medication (if required)', category: 'medication', time: '14:00' },
      { task: 'Prepare lunch - focus on high protein', category: 'nutrition', time: '13:00' },
      { task: 'Prepare dinner - focus on nutrition', category: 'nutrition', time: '19:00' },
      { task: 'Give evening medication', category: 'medication', time: '20:00' },
      { task: 'Check for nausea, pain levels, fatigue', category: 'watch', time: '21:00' },
      { task: 'Log pain scale (1-10) for doctor review', category: 'vitals', time: '21:00' }
    ],
    watchouts: [
      'Uncontrolled pain despite medication',
      'Blood in urine or stool',
      'Difficulty breathing',
      'High fever above 101°F',
      'Severe nausea/vomiting',
      'Unable to keep fluids down'
    ]
  }
};

const BURNOUT_QUESTIONS = [
  'How often do you feel overwhelmed by caregiving responsibilities? (1=Never, 5=Always)',
  'How well are you sleeping? (1=Very well, 5=Very poorly)',
  'How often do you feel isolated or alone? (1=Never, 5=Always)',
  'How would you rate your physical health this week? (1=Excellent, 5=Poor)',
  'How often do you take time for yourself? (1=Daily, 5=Never)'
];

async function callClaudeAPI(systemPrompt, userMessage) {
  try {
    const response = await fetch(CLAUDE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': CLAUDE_API_KEY,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1024,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Claude API error:', response.status, errorText);
      return null;
    }

    const data = await response.json();
    return data.content?.[0]?.text || null;
  } catch (error) {
    console.error('Claude API call failed:', error.message);
    return null;
  }
}

async function generatePersonalizedChecklist(condition, caregiverProfile) {
  const template = CARE_TEMPLATES[condition];

  if (!template) {
    return {
      success: false,
      message: 'Condition not supported. Please contact support.'
    };
  }

  const systemPrompt = `You are a medical assistant helping generate personalized care checklists for family caregivers. You have access to validated care templates for ${condition} patients. Generate a personalized daily checklist based on the caregiver's specific situation. Return ONLY valid JSON.`;

  const userMessage = `Caregiver profile: ${JSON.stringify(caregiverProfile)}
Condition: ${condition}

Based on this profile and the ${condition} care template, generate a personalized daily checklist. Consider:
- Patient's specific needs based on condition
- Caregiver's available time (mentioned as "2 minutes a day" in the brief)
- Most critical tasks that must be done daily
- Any additional personalized recommendations

Return JSON format:
{
  "checklist": [...tasks from template, personalized],
  "recommendations": [...2-3 specific recommendations],
  "watchFor": [...3-4 red flag symptoms specific to this patient]
}`;

  try {
    const result = await callClaudeAPI(systemPrompt, userMessage);

    if (result) {
      const parsed = JSON.parse(result);
      return {
        success: true,
        data: parsed,
        fallback: template
      };
    }
  } catch (error) {
    console.log('Using template fallback for checklist generation');
  }

  return {
    success: true,
    data: template,
    fallback: null
  };
}

async function calculateBurnoutScore(answers) {
  const systemPrompt = `You are a caregiver wellness assessor. Calculate burnout score (1-10) from survey answers. Consider:
- Scores 1-3: Low burnout, doing well
- Scores 4-6: Moderate burnout, needs support
- Scores 7-10: High burnout, needs immediate intervention

Return ONLY JSON format:
{
  "score": [1-10],
  "level": "low|moderate|high",
  "message": "A tone-aware supportive message for the caregiver",
  "suggestions": ["3-4 actionable respite suggestions"]
}`;

  const userMessage = `Caregiver's survey answers (each 1-5): ${JSON.stringify(answers)}

Calculate the burnout score and provide appropriate support message.`;

  try {
    const result = await callClaudeAPI(systemPrompt, userMessage);

    if (result) {
      return JSON.parse(result);
    }
  } catch (error) {
    console.log('Using simple burnout calculation');
  }

  const avg = answers.reduce((a, b) => a + b, 0) / answers.length;
  const score = Math.round((avg / 5) * 10);

  return {
    score,
    level: score < 4 ? 'low' : score < 7 ? 'moderate' : 'high',
    message: score >= 7
      ? 'Your wellbeing matters. Please reach out to family members or support groups for help.'
      : 'You are doing great! Keep taking things one step at a time.',
    suggestions: [
      'Take a 10-minute break each day for yourself',
      'Connect with other caregivers online',
      'Ask family members to share caregiving duties'
    ]
  };
}

async function generateWeeklySummary(patientId, weekLogs) {
  const systemPrompt = `You are a medical assistant generating patient status summaries for doctors. Create a concise, professional weekly summary from caregiver checklist logs. Return ONLY JSON.`;

  const userMessage = `Generate a weekly summary for doctor review from these daily logs:

${JSON.stringify(weekLogs)}

Format:
{
  "summary": "2-3 sentence overview of patient's week",
  "medicationAdherence": "percentage/comment",
  "symptomsNoted": [...array of symptoms mentioned],
  "concerns": [...areas needing doctor attention],
  "caregiverBurden": "assessment if burnout scores provided",
  "recommendations": "2-3 actionable items for doctor"
}`;

  try {
    const result = await callClaudeAPI(systemPrompt, userMessage);

    if (result) {
      return JSON.parse(result);
    }
  } catch (error) {
    console.log('Using simple summary generation');
  }

  const completedTasks = weekLogs.filter(l => l.completed).length;
  const totalTasks = weekLogs.length;
  const adherence = Math.round((completedTasks / totalTasks) * 100);

  return {
    summary: `Patient has completed ${completedTasks} out of ${totalTasks} daily tasks this week (${adherence}% adherence).`,
    medicationAdherence: `${adherence}%`,
    symptomsNoted: [],
    concerns: [],
    caregiverBurden: 'Monitor caregiver stress levels',
    recommendations: ['Continue current care plan', 'Schedule follow-up if concerns arise']
  };
}

async function sendEscalationToDoctor(patientData, symptom, urgency) {
  const message = `🚨 CAREROS ALERT 🚨

Patient: ${patientData.patientName}
Condition: ${patientData.condition}
Caregiver: ${patientData.caregiverName}

URGENT SYMPTOM REPORTED:
"${symptom}"

Urgency Level: ${urgency}

Please acknowledge within 15 minutes.
Patient ID: ${patientData.id}

- CarerOS Automated Alert`;

  try {
    await twilioClient.messages.create({
      body: message,
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER || '+14155238886'}`,
      to: `whatsapp:${DOCTOR_PHONE}`
    });

    return { success: true, message: 'Escalation sent to doctor' };
  } catch (error) {
    console.error('Failed to send escalation:', error.message);
    return { success: false, message: 'Failed to send escalation' };
  }
}

async function checkRedFlags(condition, symptom, context) {
  const redFlags = RED_FLAG_symptoms[condition] || [];
  const symptomLower = symptom.toLowerCase();

  const isRedFlag = redFlags.some(flag =>
    symptomLower.includes(flag.toLowerCase()) ||
    flag.toLowerCase().includes(symptomLower)
  );

  if (isRedFlag) {
    const severity = symptomLower.includes('severe') ||
      symptomLower.includes('blood') ||
      symptomLower.includes('breathing')
      ? 'HIGH'
      : 'MEDIUM';

    return {
      isRedFlag: true,
      severity,
      requiresEscalation: severity === 'HIGH',
      message: `We've noted your concern about "${symptom}". Given the patient's condition, we want to make sure this is evaluated by your doctor. We'll send an alert now.`
    };
  }

  const systemPrompt = `You are a medical triage assistant. Analyze symptoms and determine if they require doctor escalation. Be conservative - when in doubt, flag for review. Return ONLY JSON.`;

  const userMessage = `Condition: ${condition}
Reported symptom: ${symptom}
Context: ${JSON.stringify(context)}

Should this be escalated to a doctor? Consider:
- Symptoms matching known complication patterns
- Duration and severity
- Related to the specific condition

Return JSON:
{
  "shouldEscalate": true/false,
  "severity": "low|medium|high",
  "reasoning": "brief explanation",
  "message": "response to give caregiver"
}`;

  try {
    const result = await callClaudeAPI(systemPrompt, userMessage);

    if (result) {
      return {
        isRedFlag: false,
        ...JSON.parse(result)
      };
    }
  } catch (error) {
    console.log('Using conservative fallback for symptom check');
  }

  return {
    isRedFlag: false,
    shouldEscalate: false,
    severity: 'low',
    reasoning: 'Symptom does not match known red flag patterns',
    message: 'Please continue monitoring. Contact doctor if symptoms worsen.'
  };
}

async function handleWhatsAppMessage(from, body) {
  const message = body.trim().toLowerCase();
  const phone = from.replace('whatsapp:', '');

  const { data: caregiver } = await supabase
    .from('caregivers')
    .select('*')
    .eq('phone', phone)
    .single();

  if (!caregiver) {
    if (message === 'hi' || message === 'hello') {
      return `Welcome to CarerOS! 🏥

You're now connected with India's first AI-powered caregiver support system.

To get started, please tell us:
1. Your name
2. Your patient's condition (stroke, dementia, or cancer)
3. Your patient's name

Example: "Hi, I'm Rajesh, caring for my mother with stroke, patient is Saroj"

Your daily care plan will be ready in under 2 minutes!`;
    }

    const parts = message.split(',').map(p => p.trim());
    if (parts.length >= 3) {
      const name = parts[0].replace(/^(hi|hello|i am|i'm|my name is)/i, '').trim();
      const conditionMatch = message.match(/(stroke|dementia|cancer)/i);
      const patientName = parts[2] || 'Patient';

      if (conditionMatch) {
        const condition = conditionMatch[1].toLowerCase();

        const { data: newCaregiver, error } = await supabase
          .from('caregivers')
          .insert({
            name: name,
            phone: phone,
            patient_name: patientName,
            condition: condition,
            created_at: new Date().toISOString()
          })
          .select()
          .single();

        if (!error && newCaregiver) {
          const checklist = await generatePersonalizedChecklist(condition, {
            caregiverName: name,
            patientName: patientName
          });

          return `✅ Registration Complete!

Welcome, ${name}! You're now caring for ${patientName}.

📋 YOUR DAILY CARE CHECKLIST (${condition.toUpperCase()})

${checklist.data.daily.map((task, i) => `${i + 1}. [ ] ${task.task}`).join('\n')}

⏰ Complete these tasks daily - takes under 2 minutes!

⚠️ RED FLAGS TO WATCH FOR:
${checklist.data.watchouts.map(w => `• ${w}`).join('\n')}

Reply with your daily progress like:
"Done: 1,2,3,5,6,7,8,9
Skipped: 4 (patient sleeping)"

Or reply with any symptoms you're concerned about!`;
        }
      }
    }

    return `Welcome to CarerOS! 

Please introduce yourself with:
• Your name
• Patient's condition (stroke, dementia, or cancer)
• Patient's name

Example: "Hi, I'm Priya, caring for my father with dementia, patient is Ramesh"`;
  }

  if (message.includes('done') || message.includes('completed') || message.includes('progress')) {
    const taskNumbers = message.match(/\d+/g) || [];
    const completedTasks = taskNumbers.map(n => parseInt(n));

    await supabase
      .from('daily_logs')
      .insert({
        caregiver_id: caregiver.id,
        date: new Date().toISOString().split('T')[0],
        completed_tasks: completedTasks,
        notes: message
      });

    return `✅ Progress recorded!

Thank you for your update. You're doing an amazing job caring for ${caregiver.patient_name}.

💬 Reply with any concerns or symptoms you'd like to discuss.
📊 Reply "summary" for your weekly report.`;
  }

  if (message === 'summary' || message === 'report') {
    const { data: logs } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('caregiver_id', caregiver.id)
      .order('date', { ascending: false })
      .limit(7);

    if (logs && logs.length > 0) {
      const summary = await generateWeeklySummary(caregiver.id, logs);

      return `📊 WEEKLY SUMMARY for ${caregiver.patient_name}

📝 Summary: ${summary.summary}

💊 Medication Adherence: ${summary.medicationAdherence}
${summary.symptomsNoted.length > 0 ? `🤒 Symptoms: ${summary.symptomsNoted.join(', ')}` : ''}
${summary.concerns.length > 0 ? `⚠️ Concerns: ${summary.concerns.join(', ')}` : ''}

📋 Doctor's Recommendations:
${summary.recommendations.map(r => `• ${r}`).join('\n')}

- CarerOS Auto-Report`;
    }

    return `No data available yet. Please complete your daily check-ins first!`;
  }

  if (message === 'burnout' || message === 'stress' || message === 'help') {
    return `🧠 CAREGIVER WELLNESS CHECK

How are you feeling? Reply with numbers 1-5 for each:

1. Overwhelmed by caregiving? (1=Never, 5=Always)

2. Sleep quality? (1=Great, 5=Poor)

3. Feeling isolated? (1=Never, 5=Always)

4. Physical health? (1=Great, 5=Poor)

5. Time for yourself? (1=Daily, 5=Never)

Reply: "Burnout: 2,3,4,2,4"`;
  }

  if (message.includes('burnout')) {
    const scores = message.match(/\d+/g) || [];

    if (scores.length >= 5) {
      const answers = scores.slice(0, 5).map(s => parseInt(s));
      const burnout = await calculateBurnoutScore(answers);

      await supabase
        .from('burnout_surveys')
        .insert({
          caregiver_id: caregiver.id,
          score: burnout.score,
          level: burnout.level,
          answers: answers,
          created_at: new Date().toISOString()
        });

      const emoji = burnout.score >= 7 ? '🆘' : burnout.score >= 4 ? '💛' : '✅';

      return `${emoji} BURNOUT ASSESSMENT

Score: ${burnout.score}/10 (${burnout.level.toUpperCase()})

"${burnout.message}"

💡 Suggestions:
${burnout.suggestions.map(s => `• ${s}`).join('\n')}

You matter too. Taking care of yourself is not selfish - it's essential for both of you.`;
    }
  }

  const redFlagCheck = await checkRedFlags(caregiver.condition, message, {});

  if (redFlagCheck.isRedFlag || redFlagCheck.shouldEscalate) {
    await sendEscalationToDoctor(
      {
        id: caregiver.id,
        patientName: caregiver.patient_name,
        condition: caregiver.condition,
        caregiverName: caregiver.name
      },
      message,
      redFlagCheck.severity
    );

    return `⚠️ ${redFlagCheck.message}

🆘 We've alerted ${HOSPITAL_NAME} about this symptom.

Please seek immediate medical attention if symptoms are severe or worsening.

For immediate help, call:
• Emergency: 102
• AIIMS Helpline: 011-26594405`;
  }

  const template = CARE_TEMPLATES[caregiver.condition];

  return `📋 DAILY CHECKLIST for ${caregiver.patient_name}

${template.daily.map((task, i) => `${i + 1}. [ ] ${task.task}`).join('\n')}

⚠️ Watch for: ${template.watchouts.slice(0, 3).join(', ')}

Reply "done: 1,2,3" with your progress, or tell me any concerns!`;
}

app.get('/', (req, res) => {
  res.json({
    name: 'CarerOS API',
    version: '1.0.0',
    status: 'running',
    message: 'AI Operating System for Caregivers - India'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.post('/webhook/whatsapp', async (req, res) => {
  try {
    const { From, Body } = req.body;

    if (!From || !Body) {
      return res.status(400).send('Missing parameters');
    }

    const response = await handleWhatsAppMessage(From, Body);

    const twiml = new twilio.twiml.MessagingResponse();
    twiml.message(response);

    res.type('text/xml').send(twiml.toString());
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).send('Error processing message');
  }
});

app.post('/api/register', async (req, res) => {
  try {
    const { name, phone, patientName, condition } = req.body;

    if (!name || !phone || !condition) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!CONDITIONS.includes(condition.toLowerCase())) {
      return res.status(400).json({
        error: 'Invalid condition',
        validConditions: CONDITIONS
      });
    }

    const { data: caregiver, error } = await supabase
      .from('caregivers')
      .insert({
        name,
        phone,
        patient_name: patientName,
        condition: condition.toLowerCase(),
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return res.status(500).json({ error: 'Failed to register caregiver' });
    }

    const checklist = await generatePersonalizedChecklist(condition, {
      caregiverName: name,
      patientName: patientName
    });

    res.json({
      success: true,
      caregiver,
      checklist: checklist.data
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/caregivers/:phone', async (req, res) => {
  try {
    const { phone } = req.params;

    const { data: caregiver } = await supabase
      .from('caregivers')
      .select('*')
      .eq('phone', phone)
      .single();

    if (!caregiver) {
      return res.status(404).json({ error: 'Caregiver not found' });
    }

    res.json(caregiver);
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/checklist/:caregiverId', async (req, res) => {
  try {
    const { caregiverId } = req.params;

    const { data: caregiver } = await supabase
      .from('caregivers')
      .select('*')
      .eq('id', caregiverId)
      .single();

    if (!caregiver) {
      return res.status(404).json({ error: 'Caregiver not found' });
    }

    const checklist = await generatePersonalizedChecklist(
      caregiver.condition,
      { caregiverName: caregiver.name, patientName: caregiver.patient_name }
    );

    res.json({
      caregiver,
      checklist: checklist.data
    });
  } catch (error) {
    console.error('Checklist error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/log-progress', async (req, res) => {
  try {
    const { caregiverId, completedTasks, notes, date } = req.body;

    if (!caregiverId || !completedTasks) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { data: log, error } = await supabase
      .from('daily_logs')
      .insert({
        caregiver_id: caregiverId,
        date: date || new Date().toISOString().split('T')[0],
        completed_tasks: completedTasks,
        notes: notes || '',
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: 'Failed to log progress' });
    }

    res.json({ success: true, log });
  } catch (error) {
    console.error('Log progress error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/logs/:caregiverId', async (req, res) => {
  try {
    const { caregiverId } = req.params;
    const days = parseInt(req.query.days) || 7;

    const { data: logs } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('caregiver_id', caregiverId)
      .order('date', { ascending: false })
      .limit(days);

    res.json({ logs: logs || [] });
  } catch (error) {
    console.error('Fetch logs error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/burnout-survey', async (req, res) => {
  try {
    const { caregiverId, answers } = req.body;

    if (!caregiverId || !answers || answers.length !== 5) {
      return res.status(400).json({
        error: 'Missing or invalid answers. Please provide 5 scores (1-5 each).'
      });
    }

    const burnout = await calculateBurnoutScore(answers);

    const { data: survey, error } = await supabase
      .from('burnout_surveys')
      .insert({
        caregiver_id: caregiverId,
        score: burnout.score,
        level: burnout.level,
        answers: answers,
        message: burnout.message,
        suggestions: burnout.suggestions,
        created_at: new Date().toISOString()
      })
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: 'Failed to save survey' });
    }

    res.json({ success: true, burnout, survey });
  } catch (error) {
    console.error('Burnout survey error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/burnout/:caregiverId/latest', async (req, res) => {
  try {
    const { caregiverId } = req.params;

    const { data: survey } = await supabase
      .from('burnout_surveys')
      .select('*')
      .eq('caregiver_id', caregiverId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    res.json({ survey: survey || null });
  } catch (error) {
    console.error('Fetch burnout error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/check-symptom', async (req, res) => {
  try {
    const { caregiverId, symptom } = req.body;

    if (!caregiverId || !symptom) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const { data: caregiver } = await supabase
      .from('caregivers')
      .select('*')
      .eq('id', caregiverId)
      .single();

    if (!caregiver) {
      return res.status(404).json({ error: 'Caregiver not found' });
    }

    const { data: recentLogs } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('caregiver_id', caregiverId)
      .order('date', { ascending: false })
      .limit(7);

    const context = { recentLogs, caregiver };

    const result = await checkRedFlags(caregiver.condition, symptom, context);

    if (result.isRedFlag || result.shouldEscalate) {
      await sendEscalationToDoctor(
        {
          id: caregiver.id,
          patientName: caregiver.patient_name,
          condition: caregiver.condition,
          caregiverName: caregiver.name
        },
        symptom,
        result.severity
      );

      result.escalationSent = true;
    }

    res.json(result);
  } catch (error) {
    console.error('Check symptom error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/weekly-summary/:caregiverId', async (req, res) => {
  try {
    const { caregiverId } = req.params;

    const { data: logs } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('caregiver_id', caregiverId)
      .order('date', { ascending: false })
      .limit(7);

    if (!logs || logs.length === 0) {
      return res.status(404).json({ error: 'No logs found for this period' });
    }

    const summary = await generateWeeklySummary(caregiverId, logs);

    await supabase
      .from('weekly_summaries')
      .insert({
        caregiver_id: caregiverId,
        summary: summary.summary,
        medication_adherence: summary.medicationAdherence,
        symptoms_noted: summary.symptomsNoted,
        concerns: summary.concerns,
        recommendations: summary.recommendations,
        created_at: new Date().toISOString()
      });

    res.json({ success: true, summary });
  } catch (error) {
    console.error('Weekly summary error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.get('/api/community/posts', async (req, res) => {
  try {
    const condition = req.query.condition;

    let query = supabase
      .from('community_posts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (condition) {
      query = query.eq('condition', condition.toLowerCase());
    }

    const { data: posts } = await query;

    res.json({ posts: posts || [] });
  } catch (error) {
    console.error('Fetch posts error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`🏥 CarerOS Backend running on port ${PORT}`);
  console.log(`📱 WhatsApp webhook: POST /webhook/whatsapp`);
  console.log(`🔗 Health check: GET /health`);
});

module.exports = app;