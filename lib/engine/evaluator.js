/**
 * DETERMINISTIC QUESTION → PLAYER ATTRIBUTE CHECKER
 * ─────────────────────────────────────────────────────
 * Robust JavaScript port of Python's qa_filter.py _check_player logic.
 * Dynamically maps any flat question string to concrete candidate database fields.
 */

export function checkPlayerAttribute(player, questionText) {
  if (!player || !questionText) return false;
  const q = questionText.toLowerCase().trim();
  const p = player;

  // 1. Direct name check (for guess confirmation)
  if (q.startsWith('is the player ') && q.endsWith('?')) {
    const name = (p.name || '').toLowerCase();
    const qClean = q.substring('is the player '.length, q.length - 1).trim();
    if (qClean.includes('one of')) {
      const namesStr = qClean.split('one of:')[1] || qClean.split('one of')[1] || qClean;
      const namesList = namesStr.split(',').map(n => n.trim().toLowerCase());
      return namesList.includes(name);
    }
    return name === qClean;
  }

  // 2. Team questions: "Has this player ever played for X?"
  if (q.includes('played for')) {
    const teamName = questionText.split(/played for /i)[1]?.replace(/\?$/, '').trim();
    const teams = p.teams || [];
    if (q.includes('played for only one')) {
      return teams.length === 1;
    }
    if (teamName) {
      const lowerTeam = teamName.toLowerCase();
      for (const t of teams) {
        if (t && (t.toLowerCase() === lowerTeam || t.toLowerCase().includes(lowerTeam) || lowerTeam.includes(t.toLowerCase()))) {
          return true;
        }
      }
    }
    // Number of teams count checks
    if (q.includes('or more ipl teams') || q.includes('more ipl teams') || q.includes('multiple ipl teams')) {
      const nums = q.match(/\d+/);
      if (nums) {
        return teams.length >= parseInt(nums[0], 10);
      }
      return teams.length > 1;
    }
    return false;
  }

  // Number of teams
  if (q.includes('played for only one ipl team')) {
    return (p.teams || []).length === 1;
  }

  // 3. Role questions: "primarily a X"
  if (q.includes('primarily a')) {
    const roleName = questionText.split(/primarily a /i)[1]?.replace(/\?$/, '').trim().toLowerCase();
    const playerRole = (p.role || '').toLowerCase();
    return playerRole === roleName;
  }

  // 4. Season questions: "Did this player play in the YYYY IPL season?"
  if (q.includes('ipl season')) {
    for (let y = 2008; y <= 2030; y++) {
      if (q.includes(String(y))) {
        return (p.seasons || []).includes(y);
      }
    }
    return false;
  }

  // 5. Debut exact year: "Did this player debut in the IPL in YYYY?"
  if (q.includes('debut in the ipl in')) {
    for (let y = 2008; y <= 2030; y++) {
      if (q.includes(String(y))) {
        return p.debut === y;
      }
    }
    return false;
  }

  // Debut ranges
  if (q.includes('debut before 2012')) {
    return (p.debut || 9999) < 2012;
  }
  if (q.includes('debut between 2012 and 2016')) {
    const d = p.debut || 0;
    return d >= 2012 && d <= 2016;
  }
  if (q.includes('debut between 2017 and 2021')) {
    const d = p.debut || 0;
    return d >= 2017 && d <= 2021;
  }
  if (q.includes('debut after 2021')) {
    return (p.debut || 0) > 2021;
  }

  // 6. Active / retired status
  if (q.includes('still active') || (q.includes('active') && q.includes('2024'))) {
    return p.is_active || (p.last_year || 0) >= 2024;
  }
  if (q.includes('retired') && q.includes('before 2022')) {
    return (p.last_year || 9999) < 2022;
  }

  // Last year played
  if (q.includes('last play') || q.includes('last played')) {
    const ly = p.last_year || 0;
    if (q.includes('before 2015')) return ly < 2015;
    if (q.includes('before 2018')) return ly < 2018;
    if (q.includes('before 2020')) return ly < 2020;
  }
  if (q.includes('play in ipl in 2026') || q.includes('played in ipl in 2026')) {
    return (p.seasons || []).includes(2026);
  }
  if (q.includes('2025 or later')) {
    return (p.last_year || 0) >= 2025;
  }

  // 7. Runs thresholds
  if (q.includes('scored more than') && q.includes('runs')) {
    return extractThresholdCheck(q, p.runs || 0, 'more');
  }
  if (q.includes('scored fewer than') && q.includes('runs')) {
    return extractThresholdCheck(q, p.runs || 0, 'fewer');
  }

  // 8. Wickets thresholds
  if (q.includes('taken more than') && q.includes('wicket')) {
    return extractThresholdCheck(q, p.wickets || 0, 'more');
  }
  if (q.includes('taken fewer than') && q.includes('wicket')) {
    return extractThresholdCheck(q, p.wickets || 0, 'fewer');
  }
  if (q.includes('taken zero') && q.includes('wicket')) {
    return (p.wickets || 0) === 0;
  }

  // 9. Matches thresholds
  if (q.includes('played more than') && q.includes('match')) {
    return extractThresholdCheck(q, p.matches || 0, 'more');
  }
  if (q.includes('played fewer than') && q.includes('match')) {
    return extractThresholdCheck(q, p.matches || 0, 'fewer');
  }

  // 10. Strike rate
  const sr = p.sr || 0;
  if (q.includes('strike rate above 150')) return sr > 150;
  if (q.includes('strike rate above 140')) return sr > 140;
  if (q.includes('strike rate above 130')) return sr > 130;
  if (q.includes('strike rate between 120 and 140')) return sr >= 120 && sr <= 140;
  if (q.includes('strike rate below 120')) return sr < 120;
  if (q.includes('strike rate below 100')) return sr < 100;

  // 11. Economy rate
  let econ = p.econ;
  if (econ === null || econ === undefined) econ = 999;
  if (q.includes('economy under 7')) return econ < 7;
  if (q.includes('economy under 8')) return econ < 8;
  if (q.includes('economy above 9')) return econ > 9;
  if (q.includes('economy above 10')) return econ > 10;

  // 12. Boolean attributes
  if (q.includes('overseas') && (q.includes('non-indian') || q.includes('non indian'))) {
    return !!p.is_overseas;
  }
  if (q.includes('indian player') && !q.includes('non')) {
    return !p.is_overseas;
  }
  if (q.includes('open the batting') || q.includes('opens the batting')) {
    return !!p.is_opener;
  }
  if (q.includes('middle-order') || q.includes('middle order')) {
    return !!p.is_middle;
  }
  if (q.includes('finisher')) {
    return !!p.is_finisher;
  }
  if (q.includes('wicket-keeper') || q.includes('wicketkeeper') || q.includes('wicket keeper')) {
    return !!p.is_wk;
  }

  // 13. Sixes thresholds
  if (q.includes('sixes')) {
    const sixes = p.sixes || 0;
    if (q.includes('more than') || q.includes('hit more than')) {
      return extractThresholdCheck(q, sixes, 'more');
    }
    if (q.includes('fewer than') || q.includes('hit fewer than')) {
      return extractThresholdCheck(q, sixes, 'fewer');
    }
  }

  // 14. Fours thresholds
  if (q.includes('fours')) {
    const fours = p.fours || 0;
    if (q.includes('more than') || q.includes('hit more than')) {
      return extractThresholdCheck(q, fours, 'more');
    }
  }

  // 15. Centuries
  const cents = p.centuries || 0;
  if (q.includes('scored an ipl century') && !q.includes('multiple')) {
    return cents >= 1;
  }
  if (q.includes('multiple ipl centuries') || q.includes('multiple centuries')) {
    return cents >= 2;
  }
  if (q.includes('5 or more ipl centuries')) {
    return cents >= 5;
  }

  // 16. Fifties
  const fifs = p.fifties || 0;
  if (q.includes('scored an ipl fifty') && !q.includes('or more')) {
    return fifs >= 1;
  }
  if (q.includes('10 or more ipl fifties')) return fifs >= 10;
  if (q.includes('20 or more ipl fifties')) return fifs >= 20;
  if (q.includes('30 or more ipl fifties')) return fifs >= 30;

  // 17. High score thresholds
  if (q.includes('highest innings')) {
    return extractThresholdCheck(q, p.hi_score || 0, 'more', '+');
  }

  // 18. Player of the Match
  if (q.includes('player of the match')) {
    return extractThresholdCheck(q, p.pom || 0, 'more', '+');
  }

  // 19. Catches
  if (q.includes('catches')) {
    return extractThresholdCheck(q, p.catches || 0, 'more', '+');
  }

  // 20. Titles
  const titles = p.titles || 0;
  if (q.includes('never won an ipl title')) return titles === 0;
  if (q.includes('multiple ipl titles') || q.includes('won multiple')) {
    return titles >= 2;
  }
  if (q.includes('3 or more ipl titles')) return titles >= 3;
  if (q.includes('won at least one ipl title') || q.includes('won an ipl title')) {
    return titles >= 1;
  }

  // 21. Seasons count
  const ns = p.num_seasons || 0;
  if (q.includes('only 1 ipl season')) return ns === 1;
  if (q.includes('fewer than 3 ipl seasons')) return ns < 3;
  if (q.includes('ipl seasons')) {
    return extractThresholdCheck(q, ns, 'more', '+');
  }

  // 22. Fame score
  const fame = p.fame || 0;
  if (q.includes('fame score above 100')) return fame > 100;
  if (q.includes('fame score above 50')) return fame > 50;
  if (q.includes('fame score below 20')) return fame < 20;

  // 23. Bowling / Batting data questions
  if (q.includes('bowled in ipl') && q.includes('bowling data')) {
    return (p.bowling_balls || 0) > 0;
  }
  if (q.includes('bowled more than') && q.includes('balls')) {
    return extractThresholdCheck(q, p.bowling_balls || 0, 'more');
  }
  if (q.includes('conceded more than') && q.includes('bowling runs')) {
    return extractThresholdCheck(q, p.bowling_runs || 0, 'more');
  }
  if (q.includes('batted in ipl') && q.includes('batting data')) {
    return !!p.has_batted || (p.runs || 0) > 0 || (p.balls || 0) > 0;
  }
  if (q.includes('faced more than') && q.includes('balls')) {
    return extractThresholdCheck(q, p.balls || 0, 'more');
  }

  return false;
}

function extractThresholdCheck(q, value, direction, suffix = '') {
  const numbers = q.match(/\d+/g);
  if (!numbers) return false;
  for (const nStr of numbers) {
    const n = parseInt(nStr, 10);
    if (n < 2008 || n > 2030) { // not a year
      if (direction === 'more') {
        return suffix === '+' ? value >= n : value > n;
      } else {
        return value < n;
      }
    }
  }
  const n = parseInt(numbers[numbers.length - 1], 10);
  if (direction === 'more') {
    return suffix === '+' ? value >= n : value > n;
  } else {
    return value < n;
  }
}
