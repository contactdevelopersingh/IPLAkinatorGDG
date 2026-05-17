import pandas as pd
import json
import numpy as np

def process_ipl_data():
    print("Loading IPL.csv...")
    try:
        df = pd.read_csv('IPL.csv', low_memory=False)
    except Exception as e:
        print(f"Error loading CSV: {e}")
        return

    print("Data loaded. Processing...")
    
    # Fill NA to prevent issues
    df['batter'] = df['batter'].fillna('Unknown')
    df['bowler'] = df['bowler'].fillna('Unknown')
    
    players = {}
    
    # Ensure columns exist
    runs_col = 'runs_batter' if 'runs_batter' in df.columns else 'batsman_runs'
    match_col = 'match_id' if 'match_id' in df.columns else 'id'
    
    # 1. Batting Stats
    batting_groups = df.groupby('batter')
    for batter, group in batting_groups:
        if batter == 'Unknown': continue
        
        runs = int(group[runs_col].sum())
        balls = len(group[group['extra_type'].isna() | (group['extra_type'] == 'legbyes') | (group['extra_type'] == 'byes') | (group['extra_type'] == 'noballs')])
        matches = int(group[match_col].nunique())
        
        # Calculate strike rate
        sr = round((runs / balls) * 100, 2) if balls > 0 else 0
        
        # Calculate high score
        match_scores = group.groupby(match_col)[runs_col].sum()
        high_score = int(match_scores.max()) if not match_scores.empty else 0
        
        # Determine teams played for
        teams = list(group['batting_team'].dropna().unique())
        
        players[batter] = {
            "id": batter.lower().replace(" ", "_").replace(".", ""),
            "name": batter,
            "runs": runs,
            "wickets": 0,
            "matches": matches,
            "sr": sr,
            "highScore": high_score,
            "teams": teams,
            "tags": []
        }

    # 2. Bowling Stats
    bowling_groups = df.groupby('bowler')
    for bowler, group in bowling_groups:
        if bowler == 'Unknown': continue
        
        # Wickets: wicket_kind not in ['run out', 'retired hurt', 'obstructing the field']
        is_wicket = group['wicket_kind'].notna() & ~group['wicket_kind'].isin(['run out', 'retired hurt', 'obstructing the field', 'retired out'])
        wickets = int(is_wicket.sum())
        
        matches = int(group[match_col].nunique())
        
        if bowler not in players:
            teams = list(group['bowling_team'].dropna().unique())
            players[bowler] = {
                "id": bowler.lower().replace(" ", "_").replace(".", ""),
                "name": bowler,
                "runs": 0,
                "wickets": wickets,
                "matches": matches,
                "sr": 0,
                "highScore": 0,
                "teams": teams,
                "tags": []
            }
        else:
            players[bowler]["wickets"] = wickets
            players[bowler]["matches"] = max(players[bowler]["matches"], matches)
            # Add bowling teams if not in batting teams
            b_teams = list(group['bowling_team'].dropna().unique())
            players[bowler]["teams"] = list(set(players[bowler]["teams"] + b_teams))
            
    # 3. Generate Tags & Roles
    final_players = []
    
    # Team name mappings to short codes for tags
    team_map = {
        'Chennai Super Kings': 'csk',
        'Mumbai Indians': 'mi',
        'Royal Challengers Bangalore': 'rcb',
        'Kolkata Knight Riders': 'kkr',
        'Sunrisers Hyderabad': 'srh',
        'Delhi Capitals': 'dc',
        'Delhi Daredevils': 'dd',
        'Rajasthan Royals': 'rr',
        'Punjab Kings': 'pbks',
        'Kings XI Punjab': 'kxip',
        'Gujarat Titans': 'gt',
        'Gujarat Lions': 'gl',
        'Lucknow Super Giants': 'lsg',
        'Rising Pune Supergiant': 'rps',
        'Rising Pune Supergiants': 'rps',
        'Pune Warriors': 'pw',
        'Deccan Chargers': 'dec',
        'Kochi Tuskers Kerala': 'ktk'
    }

    for p_name, data in players.items():
        # Only include players with decent experience to keep the engine fast and accurate
        if data['matches'] < 5 and data['runs'] < 50 and data['wickets'] < 2:
            continue
            
        tags = []
        
        # Role inference
        if data['runs'] > 500 and data['wickets'] > 20:
            tags.append("all-rounder")
        elif data['wickets'] >= 10:
            tags.append("bowler")
        else:
            tags.append("batsman")
            
        if data['runs'] > 3000:
            tags.append("legend")
            tags.append("star")
            
        if data['matches'] >= 100:
            tags.append("veteran")
            
        # Add teams as tags
        for t in data['teams']:
            if t in team_map:
                tags.append(team_map[t])
                
        # Simple nationality check for prominent players (since CSV doesn't have it natively, we rely on existing tags if we had a merge, but here we just infer basic Indian/Overseas probabilistically or leave it to the engine's generic matching)
        # We will keep it generic and let the engine use the rich stats.
        
        data['tags'] = list(set(tags))
        final_players.append(data)
        
    # Sort by matches to put famous players first
    final_players.sort(key=lambda x: x['matches'], reverse=True)
    
    print(f"Extracted {len(final_players)} significant players from CSV.")
    
    with open('data/players_auto.json', 'w', encoding='utf-8') as f:
        json.dump(final_players, f, indent=2)
        
    print("Successfully saved to data/players_auto.json")

if __name__ == '__main__':
    process_ipl_data()
