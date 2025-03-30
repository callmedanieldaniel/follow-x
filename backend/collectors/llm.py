import os
import openai
from datetime import datetime

def get_llm_insights():
    """Get insights about Elon Musk and Tesla using OpenAI API."""
    api_key = os.getenv('OPENAI_API_KEY')
    
    # If no API key is available, return mock data
    if not api_key:
        return get_mock_insights()
    
    try:
        # Set OpenAI API key
        openai.api_key = api_key
        
        # Define prompts for different insights
        prompts = [
            "What are the latest significant developments regarding Elon Musk and Tesla?",
            "What are the current challenges and opportunities for Tesla in the market?",
            "How are Elon Musk's other ventures like SpaceX, Neuralink, and X (Twitter) performing recently?",
            "What is the current sentiment towards Tesla stock among investors?",
            "What are the latest technological advancements or announcements from Tesla?"
        ]
        
        insights = []
        
        # Generate insights for each prompt
        for i, prompt in enumerate(prompts):
            response = openai.ChatCompletion.create(
                model="gpt-3.5-turbo",
                messages=[
                    {"role": "system", "content": "You are an AI assistant that provides concise, factual insights about Elon Musk and Tesla. Provide only the most recent and relevant information in a summarized format."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=300,
                temperature=0.5
            )
            
            # Extract response
            content = response.choices[0].message.content
            
            # Add insight to list
            insights.append({
                'id': f"insight_{i+1}",
                'title': prompt,
                'content': content,
                'created_at': datetime.now().isoformat(),
                'source': 'OpenAI GPT'
            })
        
        return insights
    
    except Exception as e:
        print(f"Error generating LLM insights: {e}")
        return get_mock_insights()

def get_mock_insights():
    """Return mock LLM insights when OpenAI API is not available."""
    return [
        {
            'id': 'insight_1',
            'title': 'What are the latest significant developments regarding Elon Musk and Tesla?',
            'content': 'Tesla recently announced expanded production capacity at Gigafactory Texas, with plans to increase Model Y output. Elon Musk has been focusing on Tesla\'s autonomous driving technology, promising major updates to Full Self-Driving (FSD) capabilities. Additionally, Tesla Energy has been growing with more Powerwall and Megapack deployments globally.',
            'created_at': datetime.now().isoformat(),
            'source': 'Mock Data'
        },
        {
            'id': 'insight_2',
            'title': 'What are the current challenges and opportunities for Tesla in the market?',
            'content': 'Tesla faces increasing competition in the EV market from traditional automakers and new entrants. Price competition and margin pressure remain challenges. However, opportunities include Tesla\'s lead in battery technology, its expanding energy business, and potential growth in markets like India and Southeast Asia. The company\'s AI initiatives, including robotics and autonomous driving, offer significant long-term potential.',
            'created_at': datetime.now().isoformat(),
            'source': 'Mock Data'
        },
        {
            'id': 'insight_3',
            'title': 'How are Elon Musk\'s other ventures like SpaceX, Neuralink, and X (Twitter) performing recently?',
            'content': 'SpaceX continues to advance with regular Starlink launches and Starship development. Neuralink received FDA approval for human trials and recently completed its first human implant. X (formerly Twitter) has implemented numerous changes under Musk\'s leadership, focusing on subscription revenue through X Premium and expanding into video content to compete with YouTube.',
            'created_at': datetime.now().isoformat(),
            'source': 'Mock Data'
        },
        {
            'id': 'insight_4',
            'title': 'What is the current sentiment towards Tesla stock among investors?',
            'content': 'Investor sentiment on Tesla remains mixed. Bulls point to the company\'s innovation leadership, energy business potential, and AI/robotics initiatives. Bears focus on increasing competition, margin pressure, and Musk\'s divided attention across multiple companies. Wall Street analysts have diverse price targets, with consensus viewing Tesla as more than just an automaker but pricing in significant execution risks.',
            'created_at': datetime.now().isoformat(),
            'source': 'Mock Data'
        },
        {
            'id': 'insight_5',
            'title': 'What are the latest technological advancements or announcements from Tesla?',
            'content': 'Tesla\'s recent technological focus has been on advancing FSD capabilities with improved neural networks and vision-based systems. The company has also made progress on its Dojo supercomputing platform for AI training. On the hardware side, Tesla has been working on next-generation battery cells with higher energy density and longer lifespans, as well as more efficient manufacturing techniques for vehicle production.',
            'created_at': datetime.now().isoformat(),
            'source': 'Mock Data'
        }
    ] 