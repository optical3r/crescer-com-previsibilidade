from bs4 import BeautifulSoup
import re
import sys

def extract_text(html_path, output_path):
    with open(html_path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    soup = BeautifulSoup(content, 'html.parser')
    
    # Remove script and style elements
    for element in soup(['script', 'style', 'head', 'title', 'meta', '[document]']):
        element.decompose()
    
    # Get text
    text = soup.get_text(separator='\n')
    
    # Clean up whitespace
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    
    result = '\n'.join(lines)
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(result)
    
    return result

# Extract from project CRM document
crm_text = extract_text(
    r"c:\Users\Tude\orchids-projects\orchids-presentation-deck\References\PROJETO CRM INTEGRADO - PATRÍCIA TEIXEIRA PT-20260128105413.html",
    r"c:\Users\Tude\orchids-projects\orchids-presentation-deck\References\crm_project_content.txt"
)
print(f"CRM Project: {len(crm_text)} characters extracted")

# Extract from proposal
proposal_text = extract_text(
    r"c:\Users\Tude\orchids-projects\orchids-presentation-deck\References\Proposta-2026-001-Patricia-Teixeira-_PT_-Final.html",
    r"c:\Users\Tude\orchids-projects\orchids-presentation-deck\References\proposal_content.txt"
)
print(f"Proposal: {len(proposal_text)} characters extracted")
