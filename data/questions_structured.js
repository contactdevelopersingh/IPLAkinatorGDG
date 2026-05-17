// ──────────────────────────────────────────────────────────────
// IPL AKINATOR — STRUCTURED & COMPILED QUESTION BANK (240+ questions)
// ──────────────────────────────────────────────────────────────
// This file is auto-compiled and merged from duplicate question banks.
// Uses evaluator.js checkPlayerAttribute for robust deterministic checking.
// ──────────────────────────────────────────────────────────────

import { checkPlayerAttribute } from "../lib/engine/evaluator";

const questions = [
    {
        id: "role_bat",
        cat: "role",
        tier: 1,
        ph: "Would you say your player is best known for their batting performances?",
        eval: (p) => checkPlayerAttribute(p, "Would you say your player is best known for their batting performances?")
    },
    {
        id: "role_bowl",
        cat: "role",
        tier: 1,
        ph: "Is your player primarily a bowling specialist?",
        eval: (p) => checkPlayerAttribute(p, "Is your player primarily a bowling specialist?")
    },
    {
        id: "role_ar",
        cat: "role",
        tier: 1,
        ph: "Does your player contribute significantly with both bat and ball — a genuine all-rounder?",
        eval: (p) => checkPlayerAttribute(p, "Does your player contribute significantly with both bat and ball — a genuine all-rounder?")
    },
    {
        id: "role_wk",
        cat: "role",
        tier: 2,
        ph: "Does your player don the gloves behind the stumps as a wicketkeeper?",
        eval: (p) => checkPlayerAttribute(p, "Does your player don the gloves behind the stumps as a wicketkeeper?")
    },
    {
        id: "overseas",
        cat: "nat",
        tier: 1,
        ph: "Has your player represented a country outside India in international cricket?",
        eval: (p) => checkPlayerAttribute(p, "Has your player represented a country outside India in international cricket?")
    },
    {
        id: "indian",
        cat: "nat",
        tier: 1,
        ph: "Is your player an Indian cricketer?",
        eval: (p) => checkPlayerAttribute(p, "Is your player an Indian cricketer?")
    },
    {
        id: "opener",
        cat: "pos",
        tier: 1,
        ph: "Does your player walk out to bat in the powerplay as an opener?",
        eval: (p) => checkPlayerAttribute(p, "Does your player walk out to bat in the powerplay as an opener?")
    },
    {
        id: "middle",
        cat: "pos",
        tier: 2,
        ph: "Is your player a middle-order maestro — batting at 3, 4, or 5?",
        eval: (p) => checkPlayerAttribute(p, "Is your player a middle-order maestro — batting at 3, 4, or 5?")
    },
    {
        id: "finisher",
        cat: "pos",
        tier: 2,
        ph: "Is your player known as a finisher — the one who closes out innings in the death overs?",
        eval: (p) => checkPlayerAttribute(p, "Is your player known as a finisher — the one who closes out innings in the death overs?")
    },
    {
        id: "active",
        cat: "era",
        tier: 1,
        ph: "Is your player currently active in the IPL — playing in recent seasons?",
        eval: (p) => checkPlayerAttribute(p, "Is your player currently active in the IPL — playing in recent seasons?")
    },
    {
        id: "gen_is_the_player_primarily_a_batsman",
        cat: "role",
        tier: 1,
        ph: "Is the player primarily a batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is the player primarily a batsman?")
    },
    {
        id: "gen_is_the_player_primarily_a_bowler",
        cat: "role",
        tier: 1,
        ph: "Is the player primarily a bowler?",
        eval: (p) => checkPlayerAttribute(p, "Is the player primarily a bowler?")
    },
    {
        id: "gen_is_the_player_an_allrounder",
        cat: "role",
        tier: 2,
        ph: "Is the player an all-rounder?",
        eval: (p) => checkPlayerAttribute(p, "Is the player an all-rounder?")
    },
    {
        id: "gen_is_the_player_a_wicketkeeper",
        cat: "role",
        tier: 2,
        ph: "Is the player a wicket-keeper?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a wicket-keeper?")
    },
    {
        id: "gen_is_the_player_righthanded_batsman",
        cat: "role",
        tier: 1,
        ph: "Is the player right-handed batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is the player right-handed batsman?")
    },
    {
        id: "gen_is_the_player_lefthanded_batsman",
        cat: "role",
        tier: 1,
        ph: "Is the player left-handed batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is the player left-handed batsman?")
    },
    {
        id: "gen_does_the_player_bowl_rightarm_fast",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl right-arm fast?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl right-arm fast?")
    },
    {
        id: "gen_does_the_player_bowl_leftarm_fast",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl left-arm fast?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl left-arm fast?")
    },
    {
        id: "gen_does_the_player_bowl_rightarm_spin",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl right-arm spin?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl right-arm spin?")
    },
    {
        id: "gen_does_the_player_bowl_leftarm_spin",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl left-arm spin?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl left-arm spin?")
    },
    {
        id: "gen_has_the_player_captained_an_ipl_team",
        cat: "team",
        tier: 2,
        ph: "Has the player captained an IPL team?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained an IPL team?")
    },
    {
        id: "gen_has_the_player_ever_won_an_ipl_title",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever won an IPL title?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever won an IPL title?")
    },
    {
        id: "gen_has_the_player_played_international_cricket_for_in",
        cat: "era",
        tier: 2,
        ph: "Has the player played international cricket for India?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played international cricket for India?")
    },
    {
        id: "gen_has_the_player_represented_another_international_s",
        cat: "misc",
        tier: 2,
        ph: "Has the player represented another international side (not India)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player represented another international side (not India)?")
    },
    {
        id: "gen_is_the_player_from_india",
        cat: "misc",
        tier: 2,
        ph: "Is the player from India?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from India?")
    },
    {
        id: "gen_is_the_player_from_australia",
        cat: "nat",
        tier: 2,
        ph: "Is the player from Australia?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Australia?")
    },
    {
        id: "gen_is_the_player_from_england",
        cat: "nat",
        tier: 2,
        ph: "Is the player from England?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from England?")
    },
    {
        id: "gen_is_the_player_from_south_africa",
        cat: "nat",
        tier: 2,
        ph: "Is the player from South Africa?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from South Africa?")
    },
    {
        id: "gen_is_the_player_from_west_indies",
        cat: "nat",
        tier: 2,
        ph: "Is the player from West Indies?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from West Indies?")
    },
    {
        id: "gen_is_the_player_from_pakistan",
        cat: "misc",
        tier: 2,
        ph: "Is the player from Pakistan?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Pakistan?")
    },
    {
        id: "gen_is_the_player_from_new_zealand",
        cat: "misc",
        tier: 2,
        ph: "Is the player from New Zealand?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from New Zealand?")
    },
    {
        id: "gen_is_the_player_from_sri_lanka",
        cat: "misc",
        tier: 2,
        ph: "Is the player from Sri Lanka?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Sri Lanka?")
    },
    {
        id: "gen_is_the_player_from_bangladesh",
        cat: "misc",
        tier: 2,
        ph: "Is the player from Bangladesh?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Bangladesh?")
    },
    {
        id: "gen_is_the_player_from_afghanistan",
        cat: "misc",
        tier: 2,
        ph: "Is the player from Afghanistan?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Afghanistan?")
    },
    {
        id: "gen_is_the_player_from_zimbabwe",
        cat: "misc",
        tier: 2,
        ph: "Is the player from Zimbabwe?",
        eval: (p) => checkPlayerAttribute(p, "Is the player from Zimbabwe?")
    },
    {
        id: "gen_did_the_player_debut_in_the_ipl_before_2010",
        cat: "era",
        tier: 2,
        ph: "Did the player debut in the IPL before 2010?",
        eval: (p) => checkPlayerAttribute(p, "Did the player debut in the IPL before 2010?")
    },
    {
        id: "gen_did_the_player_debut_in_the_ipl_between_2010_and_2",
        cat: "era",
        tier: 2,
        ph: "Did the player debut in the IPL between 2010 and 2015?",
        eval: (p) => checkPlayerAttribute(p, "Did the player debut in the IPL between 2010 and 2015?")
    },
    {
        id: "gen_did_the_player_debut_in_the_ipl_after_2015",
        cat: "era",
        tier: 2,
        ph: "Did the player debut in the IPL after 2015?",
        eval: (p) => checkPlayerAttribute(p, "Did the player debut in the IPL after 2015?")
    },
    {
        id: "gen_has_the_player_scored_an_ipl_century",
        cat: "stat",
        tier: 2,
        ph: "Has the player scored an IPL century?",
        eval: (p) => checkPlayerAttribute(p, "Has the player scored an IPL century?")
    },
    {
        id: "gen_has_the_player_scored_multiple_ipl_centuries",
        cat: "stat",
        tier: 2,
        ph: "Has the player scored multiple IPL centuries?",
        eval: (p) => checkPlayerAttribute(p, "Has the player scored multiple IPL centuries?")
    },
    {
        id: "gen_has_the_player_taken_a_fivewicket_haul_in_the_ipl",
        cat: "role",
        tier: 2,
        ph: "Has the player taken a five-wicket haul in the IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player taken a five-wicket haul in the IPL?")
    },
    {
        id: "gen_has_the_player_taken_multiple_fivewicket_hauls_in_",
        cat: "role",
        tier: 2,
        ph: "Has the player taken multiple five-wicket hauls in the IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player taken multiple five-wicket hauls in the IPL?")
    },
    {
        id: "gen_has_the_player_played_more_than_100_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has the player played more than 100 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played more than 100 IPL matches?")
    },
    {
        id: "gen_has_the_player_played_fewer_than_50_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has the player played fewer than 50 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played fewer than 50 IPL matches?")
    },
    {
        id: "gen_is_the_player_known_as_a_toporder_batsman_position",
        cat: "role",
        tier: 1,
        ph: "Is the player known as a top-order batsman (positions 1-3)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known as a top-order batsman (positions 1-3)?")
    },
    {
        id: "gen_is_the_player_a_middleorder_batsman_positions_46",
        cat: "team",
        tier: 1,
        ph: "Is the player a middle-order batsman (positions 4-6)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a middle-order batsman (positions 4-6)?")
    },
    {
        id: "gen_is_the_player_a_lowerorder_batsman_711",
        cat: "role",
        tier: 1,
        ph: "Is the player a lower-order batsman (7-11)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a lower-order batsman (7-11)?")
    },
    {
        id: "gen_does_the_player_regularly_open_the_batting",
        cat: "misc",
        tier: 2,
        ph: "Does the player regularly open the batting?",
        eval: (p) => checkPlayerAttribute(p, "Does the player regularly open the batting?")
    },
    {
        id: "gen_does_the_player_usually_bowl_in_the_powerplay_firs",
        cat: "misc",
        tier: 2,
        ph: "Does the player usually bowl in the powerplay (first 6 overs)?",
        eval: (p) => checkPlayerAttribute(p, "Does the player usually bowl in the powerplay (first 6 overs)?")
    },
    {
        id: "gen_does_the_player_usually_bowl_in_the_death_overs_la",
        cat: "misc",
        tier: 2,
        ph: "Does the player usually bowl in the death overs (last 4-5 overs)?",
        eval: (p) => checkPlayerAttribute(p, "Does the player usually bowl in the death overs (last 4-5 overs)?")
    },
    {
        id: "gen_is_the_player_known_for_powerhitting",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for power-hitting?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for power-hitting?")
    },
    {
        id: "gen_is_the_player_known_for_classical_technique",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for classical technique?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for classical technique?")
    },
    {
        id: "gen_has_the_player_been_an_ipl_team_mentor_or_coach",
        cat: "team",
        tier: 2,
        ph: "Has the player been an IPL team mentor or coach?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been an IPL team mentor or coach?")
    },
    {
        id: "gen_has_the_player_captained_his_national_side",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained his national side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained his national side?")
    },
    {
        id: "gen_has_the_player_ever_been_named_player_of_the_match",
        cat: "stat",
        tier: 2,
        ph: "Has the player ever been named Player of the Match in IPL finals?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever been named Player of the Match in IPL finals?")
    },
    {
        id: "gen_has_the_player_won_an_icc_trophy_with_his_national",
        cat: "team",
        tier: 2,
        ph: "Has the player won an ICC trophy with his national team?",
        eval: (p) => checkPlayerAttribute(p, "Has the player won an ICC trophy with his national team?")
    },
    {
        id: "gen_is_the_players_primary_role_batting_allrounder",
        cat: "role",
        tier: 2,
        ph: "Is the player's primary role batting all-rounder?",
        eval: (p) => checkPlayerAttribute(p, "Is the player's primary role batting all-rounder?")
    },
    {
        id: "gen_is_the_players_primary_role_bowling_allrounder",
        cat: "role",
        tier: 2,
        ph: "Is the player's primary role bowling all-rounder?",
        eval: (p) => checkPlayerAttribute(p, "Is the player's primary role bowling all-rounder?")
    },
    {
        id: "gen_has_the_player_ever_been_released_midseason",
        cat: "team",
        tier: 2,
        ph: "Has the player ever been released mid-season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever been released mid-season?")
    },
    {
        id: "gen_has_the_player_been_traded_between_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has the player been traded between IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been traded between IPL teams?")
    },
    {
        id: "gen_has_the_player_played_for_more_than_3_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has the player played for more than 3 IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played for more than 3 IPL teams?")
    },
    {
        id: "gen_has_the_player_played_only_for_one_ipl_franchise",
        cat: "misc",
        tier: 2,
        ph: "Has the player played only for one IPL franchise?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played only for one IPL franchise?")
    },
    {
        id: "gen_is_the_player_younger_than_25",
        cat: "misc",
        tier: 2,
        ph: "Is the player younger than 25?",
        eval: (p) => checkPlayerAttribute(p, "Is the player younger than 25?")
    },
    {
        id: "gen_is_the_player_older_than_35",
        cat: "misc",
        tier: 2,
        ph: "Is the player older than 35?",
        eval: (p) => checkPlayerAttribute(p, "Is the player older than 35?")
    },
    {
        id: "gen_is_the_player_between_25_and_30",
        cat: "misc",
        tier: 2,
        ph: "Is the player between 25 and 30?",
        eval: (p) => checkPlayerAttribute(p, "Is the player between 25 and 30?")
    },
    {
        id: "gen_has_the_player_captained_an_international_t20_side",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained an international T20 side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained an international T20 side?")
    },
    {
        id: "gen_is_the_player_a_leftarm_orthodox_spinner",
        cat: "misc",
        tier: 2,
        ph: "Is the player a left-arm orthodox spinner?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a left-arm orthodox spinner?")
    },
    {
        id: "gen_is_the_player_a_legspinner",
        cat: "misc",
        tier: 2,
        ph: "Is the player a leg-spinner?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a leg-spinner?")
    },
    {
        id: "gen_is_the_player_an_offspinner",
        cat: "misc",
        tier: 2,
        ph: "Is the player an off-spinner?",
        eval: (p) => checkPlayerAttribute(p, "Is the player an off-spinner?")
    },
    {
        id: "gen_is_the_player_a_mystery_spinner_eg_doosra_carrom_b",
        cat: "misc",
        tier: 2,
        ph: "Is the player a mystery spinner (e.g., doosra, carrom ball)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a mystery spinner (e.g., doosra, carrom ball)?")
    },
    {
        id: "gen_is_the_player_known_for_slower_balls_and_variation",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for slower balls and variations?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for slower balls and variations?")
    },
    {
        id: "gen_has_the_player_been_part_of_an_ipl_auction_retenti",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of an IPL auction retention?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of an IPL auction retention?")
    },
    {
        id: "gen_was_the_player_bought_in_the_last_two_auctions",
        cat: "misc",
        tier: 2,
        ph: "Was the player bought in the last two auctions?",
        eval: (p) => checkPlayerAttribute(p, "Was the player bought in the last two auctions?")
    },
    {
        id: "gen_has_the_player_been_in_an_ipl_auction_for_more_tha",
        cat: "era",
        tier: 2,
        ph: "Has the player been in an IPL auction for more than 5 seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been in an IPL auction for more than 5 seasons?")
    },
    {
        id: "gen_has_the_player_ever_captained_an_ipl_side_to_the_p",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever captained an IPL side to the playoffs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever captained an IPL side to the playoffs?")
    },
    {
        id: "gen_has_the_player_scored_more_than_2000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has the player scored more than 2000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player scored more than 2000 IPL runs?")
    },
    {
        id: "gen_has_the_player_scored_fewer_than_500_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has the player scored fewer than 500 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player scored fewer than 500 IPL runs?")
    },
    {
        id: "gen_has_the_player_taken_more_than_100_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has the player taken more than 100 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has the player taken more than 100 IPL wickets?")
    },
    {
        id: "gen_has_the_player_taken_fewer_than_20_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has the player taken fewer than 20 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has the player taken fewer than 20 IPL wickets?")
    },
    {
        id: "gen_has_the_player_represented_an_ipl_emerging_players",
        cat: "misc",
        tier: 2,
        ph: "Has the player represented an IPL Emerging Players program?",
        eval: (p) => checkPlayerAttribute(p, "Has the player represented an IPL Emerging Players program?")
    },
    {
        id: "gen_is_the_player_known_for_fielding_excellence_slipsi",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for fielding excellence (slips/inner ring)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for fielding excellence (slips/inner ring)?")
    },
    {
        id: "gen_is_the_player_primarily_a_specialist_fielder",
        cat: "role",
        tier: 2,
        ph: "Is the player primarily a specialist fielder?",
        eval: (p) => checkPlayerAttribute(p, "Is the player primarily a specialist fielder?")
    },
    {
        id: "gen_has_the_player_ever_won_an_ipl_orange_cap",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever won an IPL Orange Cap?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever won an IPL Orange Cap?")
    },
    {
        id: "gen_has_the_player_ever_won_an_ipl_purple_cap",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever won an IPL Purple Cap?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever won an IPL Purple Cap?")
    },
    {
        id: "gen_has_the_player_ever_won_the_mvp_or_most_valuable_p",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever won the MVP or Most Valuable Player in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever won the MVP or Most Valuable Player in IPL?")
    },
    {
        id: "gen_has_the_player_played_in_the_ipl_allstar_or_exhibi",
        cat: "era",
        tier: 2,
        ph: "Has the player played in the IPL all-star or exhibition matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in the IPL all-star or exhibition matches?")
    },
    {
        id: "gen_is_the_player_known_for_a_signature_celebration",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for a signature celebration?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for a signature celebration?")
    },
    {
        id: "gen_has_the_player_played_county_cricket_in_england",
        cat: "nat",
        tier: 2,
        ph: "Has the player played county cricket in England?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played county cricket in England?")
    },
    {
        id: "gen_has_the_player_played_in_the_big_bash_league_austr",
        cat: "era",
        tier: 2,
        ph: "Has the player played in the Big Bash League (Australia)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in the Big Bash League (Australia)?")
    },
    {
        id: "gen_has_the_player_played_in_the_caribbean_premier_lea",
        cat: "team",
        tier: 2,
        ph: "Has the player played in the Caribbean Premier League?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in the Caribbean Premier League?")
    },
    {
        id: "gen_has_the_player_played_in_the_pakistan_super_league",
        cat: "era",
        tier: 2,
        ph: "Has the player played in the Pakistan Super League?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in the Pakistan Super League?")
    },
    {
        id: "gen_has_the_player_captained_an_under19_national_side",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained an Under-19 national side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained an Under-19 national side?")
    },
    {
        id: "gen_was_the_player_a_part_of_an_under19_world_cup_squa",
        cat: "misc",
        tier: 2,
        ph: "Was the player a part of an Under-19 World Cup squad?",
        eval: (p) => checkPlayerAttribute(p, "Was the player a part of an Under-19 World Cup squad?")
    },
    {
        id: "gen_has_the_player_served_as_a_specialist_finisher",
        cat: "misc",
        tier: 2,
        ph: "Has the player served as a specialist finisher?",
        eval: (p) => checkPlayerAttribute(p, "Has the player served as a specialist finisher?")
    },
    {
        id: "gen_does_the_player_bat_left_and_bowl_right",
        cat: "misc",
        tier: 2,
        ph: "Does the player bat left and bowl right?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bat left and bowl right?")
    },
    {
        id: "gen_does_the_player_bat_right_and_bowl_left",
        cat: "misc",
        tier: 2,
        ph: "Does the player bat right and bowl left?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bat right and bowl left?")
    },
    {
        id: "gen_has_the_player_been_a_net_bowler_turned_pro",
        cat: "role",
        tier: 1,
        ph: "Has the player been a net bowler turned pro?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a net bowler turned pro?")
    },
    {
        id: "gen_has_the_player_been_a_surprise_breakout_in_ipl_sea",
        cat: "era",
        tier: 2,
        ph: "Has the player been a surprise breakout in IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a surprise breakout in IPL seasons?")
    },
    {
        id: "gen_has_the_player_been_injured_for_a_full_season",
        cat: "era",
        tier: 2,
        ph: "Has the player been injured for a full season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been injured for a full season?")
    },
    {
        id: "gen_has_the_player_returned_from_a_longterm_injury_to_",
        cat: "misc",
        tier: 2,
        ph: "Has the player returned from a long-term injury to play IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player returned from a long-term injury to play IPL?")
    },
    {
        id: "gen_has_the_player_ever_captained_a_franchise_in_an_ip",
        cat: "era",
        tier: 2,
        ph: "Has the player ever captained a franchise in an IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever captained a franchise in an IPL season?")
    },
    {
        id: "gen_was_the_player_part_of_a_zero_or_lowcost_signing",
        cat: "misc",
        tier: 2,
        ph: "Was the player part of a zero or low-cost signing?",
        eval: (p) => checkPlayerAttribute(p, "Was the player part of a zero or low-cost signing?")
    },
    {
        id: "gen_has_the_player_been_involved_in_matchwinning_partn",
        cat: "stat",
        tier: 2,
        ph: "Has the player been involved in match-winning partnerships?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in match-winning partnerships?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_record_partnership",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a record partnership?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a record partnership?")
    },
    {
        id: "gen_has_the_player_hit_more_than_100_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has the player hit more than 100 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player hit more than 100 sixes in IPL?")
    },
    {
        id: "gen_has_the_player_hit_fewer_than_20_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has the player hit fewer than 20 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player hit fewer than 20 sixes in IPL?")
    },
    {
        id: "gen_does_the_player_bowl_with_a_slingy_action",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl with a slingy action?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl with a slingy action?")
    },
    {
        id: "gen_does_the_player_bowl_with_a_classical_higharm_acti",
        cat: "misc",
        tier: 2,
        ph: "Does the player bowl with a classical high-arm action?",
        eval: (p) => checkPlayerAttribute(p, "Does the player bowl with a classical high-arm action?")
    },
    {
        id: "gen_is_the_player_known_to_bat_in_powerplay_aggressive",
        cat: "misc",
        tier: 2,
        ph: "Is the player known to bat in powerplay aggressively?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known to bat in powerplay aggressively?")
    },
    {
        id: "gen_is_the_player_known_to_anchor_innings",
        cat: "misc",
        tier: 2,
        ph: "Is the player known to anchor innings?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known to anchor innings?")
    },
    {
        id: "gen_is_the_player_a_top_ten_runscorer_for_his_franchis",
        cat: "stat",
        tier: 2,
        ph: "Is the player a top ten run-scorer for his franchise historically?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a top ten run-scorer for his franchise historically?")
    },
    {
        id: "gen_is_the_player_a_top_ten_wickettaker_for_his_franch",
        cat: "role",
        tier: 2,
        ph: "Is the player a top ten wicket-taker for his franchise historically?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a top ten wicket-taker for his franchise historically?")
    },
    {
        id: "gen_has_the_player_been_a_net_coach_or_mentor_postreti",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a net coach or mentor post-retirement?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a net coach or mentor post-retirement?")
    },
    {
        id: "gen_has_the_player_played_in_more_than_one_t20_franchi",
        cat: "era",
        tier: 2,
        ph: "Has the player played in more than one T20 franchise league?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in more than one T20 franchise league?")
    },
    {
        id: "gen_has_the_player_held_a_leadership_role_beyond_capta",
        cat: "role",
        tier: 2,
        ph: "Has the player held a leadership role beyond captain (e.g., mentor)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player held a leadership role beyond captain (e.g., mentor)?")
    },
    {
        id: "gen_has_the_player_coached_youth_teams_or_academies",
        cat: "team",
        tier: 2,
        ph: "Has the player coached youth teams or academies?",
        eval: (p) => checkPlayerAttribute(p, "Has the player coached youth teams or academies?")
    },
    {
        id: "gen_is_the_player_a_frequent_powerplay_wickettaker",
        cat: "role",
        tier: 2,
        ph: "Is the player a frequent powerplay wicket-taker?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a frequent powerplay wicket-taker?")
    },
    {
        id: "gen_is_the_player_a_specialist_deathovers_bowler",
        cat: "role",
        tier: 1,
        ph: "Is the player a specialist death-overs bowler?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a specialist death-overs bowler?")
    },
    {
        id: "gen_is_the_player_more_successful_at_home_venues",
        cat: "misc",
        tier: 2,
        ph: "Is the player more successful at home venues?",
        eval: (p) => checkPlayerAttribute(p, "Is the player more successful at home venues?")
    },
    {
        id: "gen_is_the_player_more_successful_in_away_venues",
        cat: "misc",
        tier: 2,
        ph: "Is the player more successful in away venues?",
        eval: (p) => checkPlayerAttribute(p, "Is the player more successful in away venues?")
    },
    {
        id: "gen_does_the_player_prefer_batting_on_fast_pitches",
        cat: "misc",
        tier: 2,
        ph: "Does the player prefer batting on fast pitches?",
        eval: (p) => checkPlayerAttribute(p, "Does the player prefer batting on fast pitches?")
    },
    {
        id: "gen_does_the_player_prefer_batting_on_spinfriendly_pit",
        cat: "misc",
        tier: 2,
        ph: "Does the player prefer batting on spin-friendly pitches?",
        eval: (p) => checkPlayerAttribute(p, "Does the player prefer batting on spin-friendly pitches?")
    },
    {
        id: "gen_has_the_player_played_a_key_role_in_a_championship",
        cat: "role",
        tier: 2,
        ph: "Has the player played a key role in a championship season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played a key role in a championship season?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_losing_streak_over_a",
        cat: "era",
        tier: 2,
        ph: "Has the player been part of a losing streak over a season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a losing streak over a season?")
    },
    {
        id: "gen_does_the_player_often_bat_at_number_3",
        cat: "misc",
        tier: 2,
        ph: "Does the player often bat at number 3?",
        eval: (p) => checkPlayerAttribute(p, "Does the player often bat at number 3?")
    },
    {
        id: "gen_does_the_player_often_bat_at_number_5",
        cat: "misc",
        tier: 2,
        ph: "Does the player often bat at number 5?",
        eval: (p) => checkPlayerAttribute(p, "Does the player often bat at number 5?")
    },
    {
        id: "gen_does_the_player_often_bowl_the_opening_over",
        cat: "misc",
        tier: 2,
        ph: "Does the player often bowl the opening over?",
        eval: (p) => checkPlayerAttribute(p, "Does the player often bowl the opening over?")
    },
    {
        id: "gen_does_the_player_open_the_bowling_regularly",
        cat: "misc",
        tier: 2,
        ph: "Does the player open the bowling regularly?",
        eval: (p) => checkPlayerAttribute(p, "Does the player open the bowling regularly?")
    },
    {
        id: "gen_has_the_player_been_a_reserve_or_bench_player_freq",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a reserve or bench player frequently?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a reserve or bench player frequently?")
    },
    {
        id: "gen_has_the_player_been_a_consistent_starter_in_xi",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a consistent starter in XI?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a consistent starter in XI?")
    },
    {
        id: "gen_has_the_player_represented_a_domestic_firstclass_s",
        cat: "misc",
        tier: 2,
        ph: "Has the player represented a domestic first-class side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player represented a domestic first-class side?")
    },
    {
        id: "gen_has_the_player_played_more_than_200_professional_t",
        cat: "misc",
        tier: 2,
        ph: "Has the player played more than 200 professional T20s?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played more than 200 professional T20s?")
    },
    {
        id: "gen_has_the_player_captained_a_domestic_t20_side",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained a domestic T20 side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained a domestic T20 side?")
    },
    {
        id: "gen_has_the_player_ever_made_a_debut_century_in_t20s",
        cat: "era",
        tier: 2,
        ph: "Has the player ever made a debut century in T20s?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever made a debut century in T20s?")
    },
    {
        id: "gen_has_the_player_recorded_over_50_career_t20_fifties",
        cat: "misc",
        tier: 2,
        ph: "Has the player recorded over 50 career T20 fifties?",
        eval: (p) => checkPlayerAttribute(p, "Has the player recorded over 50 career T20 fifties?")
    },
    {
        id: "gen_is_the_player_widely_known_for_fitness_and_athleti",
        cat: "misc",
        tier: 2,
        ph: "Is the player widely known for fitness and athleticism?",
        eval: (p) => checkPlayerAttribute(p, "Is the player widely known for fitness and athleticism?")
    },
    {
        id: "gen_has_the_player_received_awards_for_community_or_ch",
        cat: "misc",
        tier: 2,
        ph: "Has the player received awards for community or charity work?",
        eval: (p) => checkPlayerAttribute(p, "Has the player received awards for community or charity work?")
    },
    {
        id: "gen_has_the_player_been_involved_in_a_major_controvers",
        cat: "misc",
        tier: 2,
        ph: "Has the player been involved in a major controversy?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in a major controversy?")
    },
    {
        id: "gen_has_the_player_been_part_of_an_international_comeb",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of an international comeback after retirement?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of an international comeback after retirement?")
    },
    {
        id: "gen_is_the_player_commonly_used_as_a_supersub_historic",
        cat: "misc",
        tier: 2,
        ph: "Is the player commonly used as a super-sub (historical rule)?",
        eval: (p) => checkPlayerAttribute(p, "Is the player commonly used as a super-sub (historical rule)?")
    },
    {
        id: "gen_does_the_player_have_a_nickname_widely_used_by_fan",
        cat: "misc",
        tier: 2,
        ph: "Does the player have a nickname widely used by fans?",
        eval: (p) => checkPlayerAttribute(p, "Does the player have a nickname widely used by fans?")
    },
    {
        id: "gen_has_the_player_ever_played_as_a_specialist_pinchhi",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever played as a specialist pinch-hitter?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever played as a specialist pinch-hitter?")
    },
    {
        id: "gen_has_the_player_been_a_leftarm_pacer_who_excels_in_",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a left-arm pacer who excels in powerplay?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a left-arm pacer who excels in powerplay?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_yorker_bowler",
        cat: "role",
        tier: 1,
        ph: "Has the player been a specialist yorker bowler?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist yorker bowler?")
    },
    {
        id: "gen_has_the_player_ever_bowled_a_hattrick_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever bowled a hat-trick in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever bowled a hat-trick in IPL?")
    },
    {
        id: "gen_has_the_player_ever_been_part_of_a_hattrick_agains",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever been part of a hat-trick against them?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever been part of a hat-trick against them?")
    },
    {
        id: "gen_has_the_player_ever_won_a_playeroftheseason_award",
        cat: "era",
        tier: 2,
        ph: "Has the player ever won a player-of-the-season award?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever won a player-of-the-season award?")
    },
    {
        id: "gen_is_the_player_included_in_the_national_odi_squad_c",
        cat: "misc",
        tier: 2,
        ph: "Is the player included in the national ODI squad currently?",
        eval: (p) => checkPlayerAttribute(p, "Is the player included in the national ODI squad currently?")
    },
    {
        id: "gen_is_the_player_included_in_the_national_t20_squad_c",
        cat: "misc",
        tier: 2,
        ph: "Is the player included in the national T20 squad currently?",
        eval: (p) => checkPlayerAttribute(p, "Is the player included in the national T20 squad currently?")
    },
    {
        id: "gen_has_the_player_played_in_more_than_10_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has the player played in more than 10 IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in more than 10 IPL seasons?")
    },
    {
        id: "gen_has_the_player_played_in_fewer_than_3_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has the player played in fewer than 3 IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played in fewer than 3 IPL seasons?")
    },
    {
        id: "gen_is_the_player_known_for_finishing_matches_in_chase",
        cat: "stat",
        tier: 2,
        ph: "Is the player known for finishing matches in chases?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for finishing matches in chases?")
    },
    {
        id: "gen_is_the_player_known_for_building_long_innings",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for building long innings?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for building long innings?")
    },
    {
        id: "gen_has_the_player_been_named_in_an_alltime_ipl_xi_by_",
        cat: "misc",
        tier: 2,
        ph: "Has the player been named in an all-time IPL XI by media?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been named in an all-time IPL XI by media?")
    },
    {
        id: "gen_has_the_player_been_inducted_into_a_franchise_hall",
        cat: "misc",
        tier: 2,
        ph: "Has the player been inducted into a franchise Hall of Fame (if any)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been inducted into a franchise Hall of Fame (if any)?")
    },
    {
        id: "gen_is_the_player_under_contract_for_the_upcoming_ipl_",
        cat: "team",
        tier: 2,
        ph: "Is the player under contract for the upcoming IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Is the player under contract for the upcoming IPL season?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_in_conditions_lik",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a specialist in conditions like Hyderabad/Mumbai?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist in conditions like Hyderabad/Mumbai?")
    },
    {
        id: "gen_is_the_player_a_regular_in_the_starting_xi_for_his",
        cat: "misc",
        tier: 2,
        ph: "Is the player a regular in the starting XI for his domestic side?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a regular in the starting XI for his domestic side?")
    },
    {
        id: "gen_has_the_player_been_a_local_recruit_from_the_franc",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a local recruit from the franchise city region?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a local recruit from the franchise city region?")
    },
    {
        id: "gen_is_the_player_a_product_of_the_franchises_academy",
        cat: "misc",
        tier: 2,
        ph: "Is the player a product of the franchise's academy?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a product of the franchise's academy?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_record_chase",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a record chase?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a record chase?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_record_defense",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a record defense?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a record defense?")
    },
    {
        id: "gen_has_the_player_captained_in_ipl_playoffs",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained in IPL playoffs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained in IPL playoffs?")
    },
    {
        id: "gen_has_the_player_been_a_wickettaker_in_powerplays_hi",
        cat: "role",
        tier: 2,
        ph: "Has the player been a wicket-taker in powerplays historically?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a wicket-taker in powerplays historically?")
    },
    {
        id: "gen_has_the_player_been_a_notable_slogsweeper_or_rever",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a notable slog-sweeper or reverse-sweeper?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a notable slog-sweeper or reverse-sweeper?")
    },
    {
        id: "gen_has_the_player_faced_more_than_3000_ipl_deliveries",
        cat: "misc",
        tier: 2,
        ph: "Has the player faced more than 3000 IPL deliveries?",
        eval: (p) => checkPlayerAttribute(p, "Has the player faced more than 3000 IPL deliveries?")
    },
    {
        id: "gen_has_the_player_conceded_more_than_3000_ipl_runs",
        cat: "stat",
        tier: 3,
        ph: "Has the player conceded more than 3000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player conceded more than 3000 IPL runs?")
    },
    {
        id: "gen_has_the_player_been_known_for_playing_spin_well",
        cat: "misc",
        tier: 2,
        ph: "Has the player been known for playing spin well?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been known for playing spin well?")
    },
    {
        id: "gen_has_the_player_been_known_for_playing_pace_well",
        cat: "misc",
        tier: 2,
        ph: "Has the player been known for playing pace well?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been known for playing pace well?")
    },
    {
        id: "gen_is_the_player_an_overseas_marquee_signing_historic",
        cat: "nat",
        tier: 2,
        ph: "Is the player an overseas marquee signing historically?",
        eval: (p) => checkPlayerAttribute(p, "Is the player an overseas marquee signing historically?")
    },
    {
        id: "gen_is_the_player_a_domestic_uncapped_signing_at_debut",
        cat: "era",
        tier: 2,
        ph: "Is the player a domestic uncapped signing at debut?",
        eval: (p) => checkPlayerAttribute(p, "Is the player a domestic uncapped signing at debut?")
    },
    {
        id: "gen_has_the_player_been_involved_in_charity_matches",
        cat: "stat",
        tier: 2,
        ph: "Has the player been involved in charity matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in charity matches?")
    },
    {
        id: "gen_has_the_player_captained_junior_representative_sid",
        cat: "misc",
        tier: 2,
        ph: "Has the player captained junior representative sides (U-23, U-19)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player captained junior representative sides (U-23, U-19)?")
    },
    {
        id: "gen_has_the_player_ever_been_a_replacement_signing_mid",
        cat: "team",
        tier: 2,
        ph: "Has the player ever been a replacement signing mid-season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever been a replacement signing mid-season?")
    },
    {
        id: "gen_does_the_player_favor_sweep_shots_strongly",
        cat: "misc",
        tier: 2,
        ph: "Does the player favor sweep shots strongly?",
        eval: (p) => checkPlayerAttribute(p, "Does the player favor sweep shots strongly?")
    },
    {
        id: "gen_does_the_player_favor_pull_and_hook_shots_strongly",
        cat: "misc",
        tier: 2,
        ph: "Does the player favor pull and hook shots strongly?",
        eval: (p) => checkPlayerAttribute(p, "Does the player favor pull and hook shots strongly?")
    },
    {
        id: "gen_has_the_player_announced_retirement_from_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has the player announced retirement from IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has the player announced retirement from IPL?")
    },
    {
        id: "gen_has_the_player_announced_retirement_from_all_forms",
        cat: "misc",
        tier: 2,
        ph: "Has the player announced retirement from all forms of cricket?",
        eval: (p) => checkPlayerAttribute(p, "Has the player announced retirement from all forms of cricket?")
    },
    {
        id: "gen_has_the_player_returned_from_a_salary_cut_to_rejoi",
        cat: "team",
        tier: 2,
        ph: "Has the player returned from a salary cut to re-join a team?",
        eval: (p) => checkPlayerAttribute(p, "Has the player returned from a salary cut to re-join a team?")
    },
    {
        id: "gen_has_the_player_been_part_of_the_playing_xi_in_fina",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of the playing XI in Finals?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of the playing XI in Finals?")
    },
    {
        id: "gen_has_the_player_bowled_in_the_final_over_of_an_ipl_",
        cat: "stat",
        tier: 2,
        ph: "Has the player bowled in the final over of an IPL match?",
        eval: (p) => checkPlayerAttribute(p, "Has the player bowled in the final over of an IPL match?")
    },
    {
        id: "gen_has_the_player_topscored_in_an_ipl_final",
        cat: "stat",
        tier: 2,
        ph: "Has the player top-scored in an IPL final?",
        eval: (p) => checkPlayerAttribute(p, "Has the player top-scored in an IPL final?")
    },
    {
        id: "gen_has_the_player_dismissed_a_toporder_international_",
        cat: "team",
        tier: 1,
        ph: "Has the player dismissed a top-order international batsman?",
        eval: (p) => checkPlayerAttribute(p, "Has the player dismissed a top-order international batsman?")
    },
    {
        id: "gen_has_the_player_been_a_mentor_to_young_players_in_f",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a mentor to young players in franchise?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a mentor to young players in franchise?")
    },
    {
        id: "gen_is_the_players_shirt_number_a_singledigit",
        cat: "misc",
        tier: 2,
        ph: "Is the player's shirt number a single-digit?",
        eval: (p) => checkPlayerAttribute(p, "Is the player's shirt number a single-digit?")
    },
    {
        id: "gen_is_the_players_shirt_number_between_10_and_30",
        cat: "misc",
        tier: 2,
        ph: "Is the player's shirt number between 10 and 30?",
        eval: (p) => checkPlayerAttribute(p, "Is the player's shirt number between 10 and 30?")
    },
    {
        id: "gen_does_the_player_participate_in_domestic_t20_league",
        cat: "era",
        tier: 2,
        ph: "Does the player participate in domestic T20 leagues outside IPL during off-season?",
        eval: (p) => checkPlayerAttribute(p, "Does the player participate in domestic T20 leagues outside IPL during off-season?")
    },
    {
        id: "gen_has_the_player_achieved_a_careerbest_in_ipl_that_r",
        cat: "misc",
        tier: 2,
        ph: "Has the player achieved a career-best in IPL that ranks top-10?",
        eval: (p) => checkPlayerAttribute(p, "Has the player achieved a career-best in IPL that ranks top-10?")
    },
    {
        id: "gen_has_the_player_been_an_instrumental_support_player",
        cat: "misc",
        tier: 2,
        ph: "Has the player been an instrumental support player rather than star?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been an instrumental support player rather than star?")
    },
    {
        id: "gen_has_the_player_been_selected_for_a_national_test_s",
        cat: "misc",
        tier: 2,
        ph: "Has the player been selected for a national Test side?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been selected for a national Test side?")
    },
    {
        id: "gen_has_the_player_been_more_successful_in_t20_than_lo",
        cat: "misc",
        tier: 2,
        ph: "Has the player been more successful in T20 than longer formats?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been more successful in T20 than longer formats?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_reverse_swing_bow",
        cat: "role",
        tier: 1,
        ph: "Has the player been a specialist reverse swing bowler?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist reverse swing bowler?")
    },
    {
        id: "gen_has_the_player_been_known_for_accuracy_and_low_eco",
        cat: "stat",
        tier: 2,
        ph: "Has the player been known for accuracy and low economy?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been known for accuracy and low economy?")
    },
    {
        id: "gen_has_the_player_been_a_bigmoney_auction_purchase_in",
        cat: "era",
        tier: 2,
        ph: "Has the player been a big-money auction purchase in any season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a big-money auction purchase in any season?")
    },
    {
        id: "gen_has_the_player_been_a_lowcost_bargain_who_overperf",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a low-cost bargain who overperformed?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a low-cost bargain who overperformed?")
    },
    {
        id: "gen_has_the_player_played_franchise_cricket_across_at_",
        cat: "misc",
        tier: 2,
        ph: "Has the player played franchise cricket across at least 3 countries?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played franchise cricket across at least 3 countries?")
    },
    {
        id: "gen_has_the_player_been_listed_in_the_icc_t20_rankings",
        cat: "misc",
        tier: 2,
        ph: "Has the player been listed in the ICC T20 rankings top 50?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been listed in the ICC T20 rankings top 50?")
    },
    {
        id: "gen_has_the_player_been_coached_by_a_former_national_c",
        cat: "misc",
        tier: 2,
        ph: "Has the player been coached by a former national captain?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been coached by a former national captain?")
    },
    {
        id: "gen_has_the_player_had_a_careerbest_performance_in_a_d",
        cat: "misc",
        tier: 2,
        ph: "Has the player had a career-best performance in a double-header?",
        eval: (p) => checkPlayerAttribute(p, "Has the player had a career-best performance in a double-header?")
    },
    {
        id: "gen_has_the_player_performed_notably_in_daynight_match",
        cat: "stat",
        tier: 2,
        ph: "Has the player performed notably in day/night matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player performed notably in day/night matches?")
    },
    {
        id: "gen_is_the_player_known_for_adaptability_across_battin",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for adaptability across batting positions?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for adaptability across batting positions?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_deathovers_finish",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a specialist death-overs finisher?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist death-overs finisher?")
    },
    {
        id: "gen_has_the_player_been_a_frequent_nightwatchman_in_ot",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a frequent nightwatchman in other formats?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a frequent nightwatchman in other formats?")
    },
    {
        id: "gen_has_the_player_been_involved_in_a_match_awarded_fo",
        cat: "stat",
        tier: 2,
        ph: "Has the player been involved in a match awarded for poor light or DLS?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in a match awarded for poor light or DLS?")
    },
    {
        id: "gen_has_the_player_acted_as_a_temporary_captain_due_to",
        cat: "misc",
        tier: 2,
        ph: "Has the player acted as a temporary captain due to injury?",
        eval: (p) => checkPlayerAttribute(p, "Has the player acted as a temporary captain due to injury?")
    },
    {
        id: "gen_has_the_player_performed_in_international_franchis",
        cat: "misc",
        tier: 2,
        ph: "Has the player performed in international franchise finals?",
        eval: (p) => checkPlayerAttribute(p, "Has the player performed in international franchise finals?")
    },
    {
        id: "gen_has_the_player_been_part_of_titlewinning_squads_mo",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of title-winning squads more than once?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of title-winning squads more than once?")
    },
    {
        id: "gen_has_the_player_been_part_of_runnerup_squads_more_t",
        cat: "stat",
        tier: 2,
        ph: "Has the player been part of runner-up squads more than once?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of runner-up squads more than once?")
    },
    {
        id: "gen_has_the_player_been_a_frequent_injury_replacement_",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a frequent injury replacement over career?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a frequent injury replacement over career?")
    },
    {
        id: "gen_has_the_player_been_involved_in_crossborder_transf",
        cat: "misc",
        tier: 2,
        ph: "Has the player been involved in cross-border transfers (franchise to franchise)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in cross-border transfers (franchise to franchise)?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_in_chasing_big_to",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a specialist in chasing big totals?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist in chasing big totals?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_in_defending_low_",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a specialist in defending low totals?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist in defending low totals?")
    },
    {
        id: "gen_has_the_player_been_awarded_for_best_fielding_in_a",
        cat: "era",
        tier: 2,
        ph: "Has the player been awarded for best fielding in a season?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been awarded for best fielding in a season?")
    },
    {
        id: "gen_is_the_player_recognized_for_innovation_in_shotmak",
        cat: "misc",
        tier: 2,
        ph: "Is the player recognized for innovation in shot-making?",
        eval: (p) => checkPlayerAttribute(p, "Is the player recognized for innovation in shot-making?")
    },
    {
        id: "gen_does_the_player_usually_bat_with_a_high_strike_rat",
        cat: "stat",
        tier: 2,
        ph: "Does the player usually bat with a high strike rate (>140)?",
        eval: (p) => checkPlayerAttribute(p, "Does the player usually bat with a high strike rate (>140)?")
    },
    {
        id: "gen_does_the_player_usually_have_a_strike_rate_between",
        cat: "stat",
        tier: 2,
        ph: "Does the player usually have a strike rate between 120-140?",
        eval: (p) => checkPlayerAttribute(p, "Does the player usually have a strike rate between 120-140?")
    },
    {
        id: "gen_does_the_player_usually_have_a_strike_rate_below_1",
        cat: "stat",
        tier: 2,
        ph: "Does the player usually have a strike rate below 120?",
        eval: (p) => checkPlayerAttribute(p, "Does the player usually have a strike rate below 120?")
    },
    {
        id: "gen_has_the_player_experimented_with_batting_positions",
        cat: "misc",
        tier: 2,
        ph: "Has the player experimented with batting positions during career?",
        eval: (p) => checkPlayerAttribute(p, "Has the player experimented with batting positions during career?")
    },
    {
        id: "gen_has_the_player_played_home_matches_primarily_in_on",
        cat: "stat",
        tier: 2,
        ph: "Has the player played home matches primarily in one city?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played home matches primarily in one city?")
    },
    {
        id: "gen_has_the_player_played_as_a_substitute_fielder_for_",
        cat: "team",
        tier: 2,
        ph: "Has the player played as a substitute fielder for multiple teams?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played as a substitute fielder for multiple teams?")
    },
    {
        id: "gen_has_the_player_recorded_a_maiden_fivewicket_haul_i",
        cat: "role",
        tier: 2,
        ph: "Has the player recorded a maiden five-wicket haul in international cricket?",
        eval: (p) => checkPlayerAttribute(p, "Has the player recorded a maiden five-wicket haul in international cricket?")
    },
    {
        id: "gen_is_the_player_available_as_a_t20_specialist_only",
        cat: "misc",
        tier: 2,
        ph: "Is the player available as a T20 specialist only?",
        eval: (p) => checkPlayerAttribute(p, "Is the player available as a T20 specialist only?")
    },
    {
        id: "gen_has_the_player_switched_national_allegiance",
        cat: "misc",
        tier: 2,
        ph: "Has the player switched national allegiance?",
        eval: (p) => checkPlayerAttribute(p, "Has the player switched national allegiance?")
    },
    {
        id: "gen_has_the_player_played_fewer_than_100_professional_",
        cat: "stat",
        tier: 2,
        ph: "Has the player played fewer than 100 professional T20 matches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played fewer than 100 professional T20 matches?")
    },
    {
        id: "gen_has_the_player_competed_in_an_ipl_season_as_an_ove",
        cat: "era",
        tier: 1,
        ph: "Has the player competed in an IPL season as an overseas player?",
        eval: (p) => checkPlayerAttribute(p, "Has the player competed in an IPL season as an overseas player?")
    },
    {
        id: "gen_has_the_player_been_a_frequent_contributor_with_ca",
        cat: "stat",
        tier: 2,
        ph: "Has the player been a frequent contributor with catches and run-outs?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a frequent contributor with catches and run-outs?")
    },
    {
        id: "gen_has_the_player_been_publicly_praised_by_prominent_",
        cat: "team",
        tier: 2,
        ph: "Has the player been publicly praised by prominent commentators?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been publicly praised by prominent commentators?")
    },
    {
        id: "gen_has_the_player_been_involved_in_social_media_contr",
        cat: "misc",
        tier: 2,
        ph: "Has the player been involved in social media controversies?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been involved in social media controversies?")
    },
    {
        id: "gen_has_the_player_participated_in_franchise_promotion",
        cat: "misc",
        tier: 2,
        ph: "Has the player participated in franchise promotional events widely?",
        eval: (p) => checkPlayerAttribute(p, "Has the player participated in franchise promotional events widely?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_franchise_leadership",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a franchise leadership group?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a franchise leadership group?")
    },
    {
        id: "gen_is_the_player_known_for_mentoring_young_domestic_t",
        cat: "misc",
        tier: 2,
        ph: "Is the player known for mentoring young domestic talents?",
        eval: (p) => checkPlayerAttribute(p, "Is the player known for mentoring young domestic talents?")
    },
    {
        id: "gen_has_the_player_had_a_viral_moment_in_ipl_history_c",
        cat: "misc",
        tier: 2,
        ph: "Has the player had a viral moment in IPL history (catch, six, celebration)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player had a viral moment in IPL history (catch, six, celebration)?")
    },
    {
        id: "gen_has_the_player_been_featured_on_team_merchandise",
        cat: "team",
        tier: 2,
        ph: "Has the player been featured on team merchandise?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been featured on team merchandise?")
    },
    {
        id: "gen_has_the_player_ever_been_given_a_benefit_match",
        cat: "stat",
        tier: 2,
        ph: "Has the player ever been given a benefit match?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever been given a benefit match?")
    },
    {
        id: "gen_has_the_player_played_a_key_role_in_reaching_playo",
        cat: "role",
        tier: 2,
        ph: "Has the player played a key role in reaching playoffs in recent seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has the player played a key role in reaching playoffs in recent seasons?")
    },
    {
        id: "gen_has_the_player_been_a_specialist_in_bowling_bounce",
        cat: "misc",
        tier: 2,
        ph: "Has the player been a specialist in bowling bouncers effectively?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been a specialist in bowling bouncers effectively?")
    },
    {
        id: "gen_has_the_player_been_effective_in_subcontinental_pi",
        cat: "misc",
        tier: 2,
        ph: "Has the player been effective in subcontinental pitches?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been effective in subcontinental pitches?")
    },
    {
        id: "gen_has_the_player_been_effective_in_seamfriendly_cond",
        cat: "misc",
        tier: 2,
        ph: "Has the player been effective in seam-friendly conditions?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been effective in seam-friendly conditions?")
    },
    {
        id: "gen_has_the_player_had_a_longterm_stint_with_one_franc",
        cat: "era",
        tier: 2,
        ph: "Has the player had a long-term stint with one franchise (5+ seasons)?",
        eval: (p) => checkPlayerAttribute(p, "Has the player had a long-term stint with one franchise (5+ seasons)?")
    },
    {
        id: "gen_has_the_player_ever_coached_at_franchise_level_pos",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever coached at franchise level post-retirement?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever coached at franchise level post-retirement?")
    },
    {
        id: "gen_has_the_player_served_as_a_commentator_or_analyst",
        cat: "misc",
        tier: 2,
        ph: "Has the player served as a commentator or analyst?",
        eval: (p) => checkPlayerAttribute(p, "Has the player served as a commentator or analyst?")
    },
    {
        id: "gen_has_the_player_performed_well_under_pressure_situa",
        cat: "misc",
        tier: 2,
        ph: "Has the player performed well under pressure situations?",
        eval: (p) => checkPlayerAttribute(p, "Has the player performed well under pressure situations?")
    },
    {
        id: "gen_has_the_player_been_known_for_consistent_strike_ro",
        cat: "misc",
        tier: 2,
        ph: "Has the player been known for consistent strike rotation?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been known for consistent strike rotation?")
    },
    {
        id: "gen_has_the_player_been_known_for_biggame_temperament",
        cat: "misc",
        tier: 2,
        ph: "Has the player been known for big-game temperament?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been known for big-game temperament?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_franchises_youth_dev",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a franchise's youth development success?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a franchise's youth development success?")
    },
    {
        id: "gen_has_the_player_ever_faced_suspension_or_ban",
        cat: "misc",
        tier: 2,
        ph: "Has the player ever faced suspension or ban?",
        eval: (p) => checkPlayerAttribute(p, "Has the player ever faced suspension or ban?")
    },
    {
        id: "gen_has_the_player_contributed_to_century_partnerships",
        cat: "stat",
        tier: 2,
        ph: "Has the player contributed to century partnerships more than once?",
        eval: (p) => checkPlayerAttribute(p, "Has the player contributed to century partnerships more than once?")
    },
    {
        id: "gen_is_the_player_commonly_selected_in_fantasy_xi_line",
        cat: "misc",
        tier: 2,
        ph: "Is the player commonly selected in fantasy XI lineups?",
        eval: (p) => checkPlayerAttribute(p, "Is the player commonly selected in fantasy XI lineups?")
    },
    {
        id: "gen_has_the_player_had_multiple_comebacks_in_career",
        cat: "misc",
        tier: 2,
        ph: "Has the player had multiple comebacks in career?",
        eval: (p) => checkPlayerAttribute(p, "Has the player had multiple comebacks in career?")
    },
    {
        id: "gen_has_the_player_been_part_of_a_crossformat_success_",
        cat: "misc",
        tier: 2,
        ph: "Has the player been part of a cross-format success story?",
        eval: (p) => checkPlayerAttribute(p, "Has the player been part of a cross-format success story?")
    },
    {
        id: "gen_has_this_player_ever_played_for_chennai_super_king",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Chennai Super Kings?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Chennai Super Kings?")
    },
    {
        id: "gen_has_this_player_ever_played_for_deccan_chargers",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Deccan Chargers?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Deccan Chargers?")
    },
    {
        id: "gen_has_this_player_ever_played_for_delhi_capitals",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Delhi Capitals?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Delhi Capitals?")
    },
    {
        id: "gen_has_this_player_ever_played_for_delhi_daredevils",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Delhi Daredevils?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Delhi Daredevils?")
    },
    {
        id: "gen_has_this_player_ever_played_for_gujarat_lions",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Gujarat Lions?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Gujarat Lions?")
    },
    {
        id: "gen_has_this_player_ever_played_for_gujarat_titans",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Gujarat Titans?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Gujarat Titans?")
    },
    {
        id: "gen_has_this_player_ever_played_for_kings_xi_punjab",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Kings XI Punjab?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Kings XI Punjab?")
    },
    {
        id: "gen_has_this_player_ever_played_for_kochi_tuskers_kera",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Kochi Tuskers Kerala?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Kochi Tuskers Kerala?")
    },
    {
        id: "gen_has_this_player_ever_played_for_kolkata_knight_rid",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Kolkata Knight Riders?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Kolkata Knight Riders?")
    },
    {
        id: "gen_has_this_player_ever_played_for_lucknow_super_gian",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Lucknow Super Giants?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Lucknow Super Giants?")
    },
    {
        id: "gen_has_this_player_ever_played_for_mumbai_indians",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Mumbai Indians?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Mumbai Indians?")
    },
    {
        id: "gen_has_this_player_ever_played_for_pune_warriors",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Pune Warriors?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Pune Warriors?")
    },
    {
        id: "gen_has_this_player_ever_played_for_punjab_kings",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Punjab Kings?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Punjab Kings?")
    },
    {
        id: "gen_has_this_player_ever_played_for_rajasthan_royals",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Rajasthan Royals?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Rajasthan Royals?")
    },
    {
        id: "gen_has_this_player_ever_played_for_rising_pune_superg",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Rising Pune Supergiant?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Rising Pune Supergiant?")
    },
    {
        id: "gen_has_this_player_ever_played_for_rising_pune_superg",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Rising Pune Supergiants?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Rising Pune Supergiants?")
    },
    {
        id: "gen_has_this_player_ever_played_for_royal_challengers_",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Royal Challengers Bangalore?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Royal Challengers Bangalore?")
    },
    {
        id: "gen_has_this_player_ever_played_for_royal_challengers_",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Royal Challengers Bengaluru?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Royal Challengers Bengaluru?")
    },
    {
        id: "gen_has_this_player_ever_played_for_sunrisers_hyderaba",
        cat: "team",
        tier: 2,
        ph: "Has this player ever played for Sunrisers Hyderabad?",
        eval: (p) => checkPlayerAttribute(p, "Has this player ever played for Sunrisers Hyderabad?")
    },
    {
        id: "gen_is_this_player_primarily_a_allrounder",
        cat: "role",
        tier: 2,
        ph: "Is this player primarily a All-rounder?",
        eval: (p) => checkPlayerAttribute(p, "Is this player primarily a All-rounder?")
    },
    {
        id: "gen_is_this_player_primarily_a_batsman",
        cat: "role",
        tier: 1,
        ph: "Is this player primarily a Batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is this player primarily a Batsman?")
    },
    {
        id: "gen_is_this_player_primarily_a_bowler",
        cat: "role",
        tier: 1,
        ph: "Is this player primarily a Bowler?",
        eval: (p) => checkPlayerAttribute(p, "Is this player primarily a Bowler?")
    },
    {
        id: "gen_is_this_player_primarily_a_wicketkeeperbatsman",
        cat: "role",
        tier: 1,
        ph: "Is this player primarily a Wicketkeeper-Batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is this player primarily a Wicketkeeper-Batsman?")
    },
    {
        id: "gen_did_this_player_play_in_the_2009_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2009 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2009 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2011_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2011 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2011 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2012_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2012 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2012 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2013_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2013 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2013 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2014_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2014 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2014 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2015_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2015 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2015 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2016_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2016 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2016 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2017_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2017 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2017 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2018_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2018 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2018 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2019_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2019 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2019 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2021_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2021 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2021 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2022_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2022 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2022 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2023_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2023 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2023 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2024_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2024 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2024 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2025_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2025 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2025 IPL season?")
    },
    {
        id: "gen_did_this_player_play_in_the_2026_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Did this player play in the 2026 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in the 2026 IPL season?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2009",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2009?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2009?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2011",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2011?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2011?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2012",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2012?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2012?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2013",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2013?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2013?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2014",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2014?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2014?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2015",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2015?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2015?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2016",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2016?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2016?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2017",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2017?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2017?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2018",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2018?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2018?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2019",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2019?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2019?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2021",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2021?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2021?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2022",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2022?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2022?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2023",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2023?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2023?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2024",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2024?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2024?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2025",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2025?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2025?")
    },
    {
        id: "gen_did_this_player_debut_in_the_ipl_in_2026",
        cat: "era",
        tier: 2,
        ph: "Did this player debut in the IPL in 2026?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut in the IPL in 2026?")
    },
    {
        id: "gen_did_this_player_debut_before_2012",
        cat: "era",
        tier: 2,
        ph: "Did this player debut before 2012?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut before 2012?")
    },
    {
        id: "gen_did_this_player_debut_between_2012_and_2016",
        cat: "era",
        tier: 2,
        ph: "Did this player debut between 2012 and 2016?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut between 2012 and 2016?")
    },
    {
        id: "gen_did_this_player_debut_between_2017_and_2021",
        cat: "era",
        tier: 2,
        ph: "Did this player debut between 2017 and 2021?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut between 2017 and 2021?")
    },
    {
        id: "gen_did_this_player_debut_after_2021",
        cat: "era",
        tier: 2,
        ph: "Did this player debut after 2021?",
        eval: (p) => checkPlayerAttribute(p, "Did this player debut after 2021?")
    },
    {
        id: "gen_is_this_player_still_active_in_ipl_played_in_2024_",
        cat: "era",
        tier: 2,
        ph: "Is this player still active in IPL (played in 2024 or later)?",
        eval: (p) => checkPlayerAttribute(p, "Is this player still active in IPL (played in 2024 or later)?")
    },
    {
        id: "gen_has_this_player_retired_from_ipl_last_played_befor",
        cat: "era",
        tier: 2,
        ph: "Has this player retired from IPL (last played before 2022)?",
        eval: (p) => checkPlayerAttribute(p, "Has this player retired from IPL (last played before 2022)?")
    },
    {
        id: "gen_is_this_player_an_overseas_nonindian_player",
        cat: "nat",
        tier: 2,
        ph: "Is this player an overseas (non-Indian) player?",
        eval: (p) => checkPlayerAttribute(p, "Is this player an overseas (non-Indian) player?")
    },
    {
        id: "gen_is_this_player_an_indian_player",
        cat: "nat",
        tier: 1,
        ph: "Is this player an Indian player?",
        eval: (p) => checkPlayerAttribute(p, "Is this player an Indian player?")
    },
    {
        id: "gen_does_this_player_open_the_batting",
        cat: "misc",
        tier: 2,
        ph: "Does this player open the batting?",
        eval: (p) => checkPlayerAttribute(p, "Does this player open the batting?")
    },
    {
        id: "gen_is_this_player_a_middleorder_batsman",
        cat: "team",
        tier: 1,
        ph: "Is this player a middle-order batsman?",
        eval: (p) => checkPlayerAttribute(p, "Is this player a middle-order batsman?")
    },
    {
        id: "gen_is_this_player_a_finisher_lowerorder_batsman",
        cat: "role",
        tier: 1,
        ph: "Is this player a finisher (lower-order batsman)?",
        eval: (p) => checkPlayerAttribute(p, "Is this player a finisher (lower-order batsman)?")
    },
    {
        id: "gen_is_this_player_a_wicketkeeper",
        cat: "role",
        tier: 2,
        ph: "Is this player a wicket-keeper?",
        eval: (p) => checkPlayerAttribute(p, "Is this player a wicket-keeper?")
    },
    {
        id: "gen_has_this_player_scored_more_than_0_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 0 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 0 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_10_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 10 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 10 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_25_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 25 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 25 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_50_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 50 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 50 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_100_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 100 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 100 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_200_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 200 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 200 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_300_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 300 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 300 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_500_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 500 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 500 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_750_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 750 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 750 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_1000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 1000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 1000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_1500_ipl_runs",
        cat: "stat",
        tier: 3,
        ph: "Has this player scored more than 1500 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 1500 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_2000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 2000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 2000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_2500_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 2500 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 2500 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_3000_ipl_runs",
        cat: "stat",
        tier: 3,
        ph: "Has this player scored more than 3000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 3000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_4000_ipl_runs",
        cat: "stat",
        tier: 3,
        ph: "Has this player scored more than 4000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 4000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_5000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 5000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 5000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_6000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 6000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 6000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_7000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 7000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 7000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_more_than_8000_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored more than 8000 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored more than 8000 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_10_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 10 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 10 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_25_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 25 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 25 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_50_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 50 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 50 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_100_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 100 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 100 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_200_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 200 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 200 IPL runs?")
    },
    {
        id: "gen_has_this_player_scored_fewer_than_500_ipl_runs",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored fewer than 500 IPL runs?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored fewer than 500 IPL runs?")
    },
    {
        id: "gen_has_this_player_taken_zero_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken zero IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken zero IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_1_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 1 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 1 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_3_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 3 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 3 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_5_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 5 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 5 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_10_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 10 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 10 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_15_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 15 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 15 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_20_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 20 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 20 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_30_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 30 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 30 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_40_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 40 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 40 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_50_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 50 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 50 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_75_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 75 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 75 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_100_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 100 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 100 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_125_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 125 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 125 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_150_ipl_wickets",
        cat: "role",
        tier: 3,
        ph: "Has this player taken more than 150 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 150 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_175_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 175 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 175 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_more_than_200_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken more than 200 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken more than 200 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_fewer_than_5_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken fewer than 5 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken fewer than 5 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_fewer_than_10_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken fewer than 10 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken fewer than 10 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_fewer_than_20_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken fewer than 20 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken fewer than 20 IPL wickets?")
    },
    {
        id: "gen_has_this_player_taken_fewer_than_50_ipl_wickets",
        cat: "role",
        tier: 2,
        ph: "Has this player taken fewer than 50 IPL wickets?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken fewer than 50 IPL wickets?")
    },
    {
        id: "gen_has_this_player_played_more_than_1_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 1 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 1 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_3_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 3 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 3 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_5_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 5 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 5 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_10_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 10 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 10 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_15_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 15 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 15 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_20_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 20 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 20 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_25_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 25 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 25 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_30_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 30 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 30 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_40_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 40 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 40 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_50_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 50 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 50 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_75_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 75 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 75 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_100_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 100 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 100 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_125_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 125 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 125 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_150_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 150 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 150 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_175_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 175 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 175 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_200_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 200 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 200 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_225_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 225 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 225 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_more_than_250_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played more than 250 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played more than 250 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_3_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 3 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 3 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_5_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 5 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 5 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_10_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 10 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 10 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_15_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 15 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 15 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_25_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 25 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 25 IPL matches?")
    },
    {
        id: "gen_has_this_player_played_fewer_than_50_ipl_matches",
        cat: "stat",
        tier: 2,
        ph: "Has this player played fewer than 50 IPL matches?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played fewer than 50 IPL matches?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_above_",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate above 150?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate above 150?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_above_",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate above 140?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate above 140?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_above_",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate above 130?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate above 130?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_betwee",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate between 120 and 140?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate between 120 and 140?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_below_",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate below 120?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate below 120?")
    },
    {
        id: "gen_does_this_player_have_a_batting_strike_rate_below_",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a batting strike rate below 100?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a batting strike rate below 100?")
    },
    {
        id: "gen_does_this_player_have_a_bowling_economy_under_7",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a bowling economy under 7?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a bowling economy under 7?")
    },
    {
        id: "gen_does_this_player_have_a_bowling_economy_under_8",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a bowling economy under 8?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a bowling economy under 8?")
    },
    {
        id: "gen_does_this_player_have_a_bowling_economy_above_9",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a bowling economy above 9?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a bowling economy above 9?")
    },
    {
        id: "gen_does_this_player_have_a_bowling_economy_above_10",
        cat: "stat",
        tier: 2,
        ph: "Does this player have a bowling economy above 10?",
        eval: (p) => checkPlayerAttribute(p, "Does this player have a bowling economy above 10?")
    },
    {
        id: "gen_has_this_player_hit_more_than_0_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 0 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 0 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_5_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 5 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 5 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_10_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 10 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 10 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_25_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 25 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 25 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_50_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 50 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 50 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_75_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 75 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 75 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_100_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 100 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 100 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_150_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 150 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 150 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_200_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 200 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 200 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_250_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 250 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 250 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_300_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 300 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 300 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_fewer_than_10_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit fewer than 10 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit fewer than 10 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_fewer_than_5_sixes_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit fewer than 5 sixes in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit fewer than 5 sixes in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_0_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 0 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 0 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_5_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 5 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 5 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_10_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 10 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 10 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_25_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 25 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 25 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_50_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 50 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 50 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_100_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 100 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 100 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_150_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 150 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 150 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_200_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 200 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 200 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_300_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 300 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 300 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_400_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 400 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 400 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_500_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 500 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 500 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_600_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 600 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 600 fours in IPL?")
    },
    {
        id: "gen_has_this_player_hit_more_than_700_fours_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player hit more than 700 fours in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player hit more than 700 fours in IPL?")
    },
    {
        id: "gen_has_this_player_scored_an_ipl_century",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored an IPL century?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored an IPL century?")
    },
    {
        id: "gen_has_this_player_scored_multiple_ipl_centuries_2",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored multiple IPL centuries (2+)?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored multiple IPL centuries (2+)?")
    },
    {
        id: "gen_has_this_player_scored_5_or_more_ipl_centuries",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored 5 or more IPL centuries?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored 5 or more IPL centuries?")
    },
    {
        id: "gen_has_this_player_scored_an_ipl_fifty",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored an IPL fifty?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored an IPL fifty?")
    },
    {
        id: "gen_has_this_player_scored_10_or_more_ipl_fifties",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored 10 or more IPL fifties?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored 10 or more IPL fifties?")
    },
    {
        id: "gen_has_this_player_scored_20_or_more_ipl_fifties",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored 20 or more IPL fifties?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored 20 or more IPL fifties?")
    },
    {
        id: "gen_has_this_player_scored_30_or_more_ipl_fifties",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored 30 or more IPL fifties?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored 30 or more IPL fifties?")
    },
    {
        id: "gen_has_this_player_scored_a_highest_innings_of_25_in_",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored a highest innings of 25+ in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored a highest innings of 25+ in IPL?")
    },
    {
        id: "gen_has_this_player_scored_a_highest_innings_of_50_in_",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored a highest innings of 50+ in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored a highest innings of 50+ in IPL?")
    },
    {
        id: "gen_has_this_player_scored_a_highest_innings_of_75_in_",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored a highest innings of 75+ in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored a highest innings of 75+ in IPL?")
    },
    {
        id: "gen_has_this_player_scored_a_highest_innings_of_100_in",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored a highest innings of 100+ in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored a highest innings of 100+ in IPL?")
    },
    {
        id: "gen_has_this_player_scored_a_highest_innings_of_150_in",
        cat: "stat",
        tier: 2,
        ph: "Has this player scored a highest innings of 150+ in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player scored a highest innings of 150+ in IPL?")
    },
    {
        id: "gen_has_this_player_won_1_player_of_the_match_awards_i",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 1+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 1+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_3_player_of_the_match_awards_i",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 3+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 3+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_5_player_of_the_match_awards_i",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 5+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 5+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_8_player_of_the_match_awards_i",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 8+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 8+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_10_player_of_the_match_awards_",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 10+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 10+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_15_player_of_the_match_awards_",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 15+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 15+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_won_20_player_of_the_match_awards_",
        cat: "stat",
        tier: 2,
        ph: "Has this player won 20+ Player of the Match awards in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 20+ Player of the Match awards in IPL?")
    },
    {
        id: "gen_has_this_player_taken_5_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 5+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 5+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_10_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 10+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 10+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_25_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 25+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 25+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_50_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 50+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 50+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_75_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 75+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 75+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_100_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 100+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 100+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_taken_150_catches_in_ipl",
        cat: "stat",
        tier: 2,
        ph: "Has this player taken 150+ catches in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player taken 150+ catches in IPL?")
    },
    {
        id: "gen_has_this_player_won_at_least_one_ipl_title",
        cat: "misc",
        tier: 2,
        ph: "Has this player won at least one IPL title?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won at least one IPL title?")
    },
    {
        id: "gen_has_this_player_won_multiple_ipl_titles_2",
        cat: "misc",
        tier: 2,
        ph: "Has this player won multiple IPL titles (2+)?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won multiple IPL titles (2+)?")
    },
    {
        id: "gen_has_this_player_won_3_or_more_ipl_titles",
        cat: "misc",
        tier: 2,
        ph: "Has this player won 3 or more IPL titles?",
        eval: (p) => checkPlayerAttribute(p, "Has this player won 3 or more IPL titles?")
    },
    {
        id: "gen_has_this_player_never_won_an_ipl_title",
        cat: "misc",
        tier: 2,
        ph: "Has this player never won an IPL title?",
        eval: (p) => checkPlayerAttribute(p, "Has this player never won an IPL title?")
    },
    {
        id: "gen_has_this_player_played_in_only_1_ipl_season",
        cat: "era",
        tier: 2,
        ph: "Has this player played in only 1 IPL season?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in only 1 IPL season?")
    },
    {
        id: "gen_has_this_player_played_in_fewer_than_3_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in fewer than 3 IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in fewer than 3 IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_2_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 2+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 2+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_3_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 3+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 3+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_5_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 5+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 5+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_7_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 7+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 7+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_8_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 8+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 8+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_10_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 10+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 10+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_12_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 12+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 12+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_14_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 14+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 14+ IPL seasons?")
    },
    {
        id: "gen_has_this_player_played_in_15_ipl_seasons",
        cat: "era",
        tier: 2,
        ph: "Has this player played in 15+ IPL seasons?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played in 15+ IPL seasons?")
    },
    {
        id: "gen_is_this_player_considered_a_major_ipl_star_fame_sc",
        cat: "misc",
        tier: 2,
        ph: "Is this player considered a major IPL star (fame score above 50)?",
        eval: (p) => checkPlayerAttribute(p, "Is this player considered a major IPL star (fame score above 50)?")
    },
    {
        id: "gen_is_this_player_considered_a_top_ipl_legend_fame_sc",
        cat: "misc",
        tier: 2,
        ph: "Is this player considered a top IPL legend (fame score above 100)?",
        eval: (p) => checkPlayerAttribute(p, "Is this player considered a top IPL legend (fame score above 100)?")
    },
    {
        id: "gen_is_this_player_a_lesserknown_ipl_player_fame_score",
        cat: "misc",
        tier: 2,
        ph: "Is this player a lesser-known IPL player (fame score below 20)?",
        eval: (p) => checkPlayerAttribute(p, "Is this player a lesser-known IPL player (fame score below 20)?")
    },
    {
        id: "gen_has_this_player_played_for_only_one_ipl_team",
        cat: "team",
        tier: 2,
        ph: "Has this player played for only one IPL team?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played for only one IPL team?")
    },
    {
        id: "gen_has_this_player_played_for_2_or_more_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has this player played for 2 or more IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played for 2 or more IPL teams?")
    },
    {
        id: "gen_has_this_player_played_for_3_or_more_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has this player played for 3 or more IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played for 3 or more IPL teams?")
    },
    {
        id: "gen_has_this_player_played_for_4_or_more_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has this player played for 4 or more IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played for 4 or more IPL teams?")
    },
    {
        id: "gen_has_this_player_played_for_5_or_more_ipl_teams",
        cat: "team",
        tier: 2,
        ph: "Has this player played for 5 or more IPL teams?",
        eval: (p) => checkPlayerAttribute(p, "Has this player played for 5 or more IPL teams?")
    },
    {
        id: "gen_has_this_player_bowled_in_ipl_has_bowling_data",
        cat: "misc",
        tier: 2,
        ph: "Has this player bowled in IPL (has bowling data)?",
        eval: (p) => checkPlayerAttribute(p, "Has this player bowled in IPL (has bowling data)?")
    },
    {
        id: "gen_has_this_player_bowled_more_than_100_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player bowled more than 100 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player bowled more than 100 balls in IPL?")
    },
    {
        id: "gen_has_this_player_bowled_more_than_500_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player bowled more than 500 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player bowled more than 500 balls in IPL?")
    },
    {
        id: "gen_has_this_player_bowled_more_than_1000_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player bowled more than 1000 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player bowled more than 1000 balls in IPL?")
    },
    {
        id: "gen_has_this_player_bowled_more_than_2000_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player bowled more than 2000 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player bowled more than 2000 balls in IPL?")
    },
    {
        id: "gen_has_this_player_conceded_more_than_500_bowling_run",
        cat: "stat",
        tier: 2,
        ph: "Has this player conceded more than 500 bowling runs in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player conceded more than 500 bowling runs in IPL?")
    },
    {
        id: "gen_has_this_player_conceded_more_than_1000_bowling_ru",
        cat: "stat",
        tier: 2,
        ph: "Has this player conceded more than 1000 bowling runs in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player conceded more than 1000 bowling runs in IPL?")
    },
    {
        id: "gen_has_this_player_batted_in_ipl_has_batting_data",
        cat: "misc",
        tier: 2,
        ph: "Has this player batted in IPL (has batting data)?",
        eval: (p) => checkPlayerAttribute(p, "Has this player batted in IPL (has batting data)?")
    },
    {
        id: "gen_has_this_player_faced_more_than_100_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player faced more than 100 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player faced more than 100 balls in IPL?")
    },
    {
        id: "gen_has_this_player_faced_more_than_500_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player faced more than 500 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player faced more than 500 balls in IPL?")
    },
    {
        id: "gen_has_this_player_faced_more_than_1000_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player faced more than 1000 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player faced more than 1000 balls in IPL?")
    },
    {
        id: "gen_has_this_player_faced_more_than_2000_balls_in_ipl",
        cat: "misc",
        tier: 2,
        ph: "Has this player faced more than 2000 balls in IPL?",
        eval: (p) => checkPlayerAttribute(p, "Has this player faced more than 2000 balls in IPL?")
    },
    {
        id: "gen_did_this_player_last_play_in_ipl_before_2015",
        cat: "era",
        tier: 2,
        ph: "Did this player last play in IPL before 2015?",
        eval: (p) => checkPlayerAttribute(p, "Did this player last play in IPL before 2015?")
    },
    {
        id: "gen_did_this_player_last_play_in_ipl_before_2018",
        cat: "era",
        tier: 2,
        ph: "Did this player last play in IPL before 2018?",
        eval: (p) => checkPlayerAttribute(p, "Did this player last play in IPL before 2018?")
    },
    {
        id: "gen_did_this_player_last_play_in_ipl_before_2020",
        cat: "era",
        tier: 2,
        ph: "Did this player last play in IPL before 2020?",
        eval: (p) => checkPlayerAttribute(p, "Did this player last play in IPL before 2020?")
    },
    {
        id: "gen_did_this_player_last_play_in_ipl_in_2025_or_later",
        cat: "era",
        tier: 2,
        ph: "Did this player last play in IPL in 2025 or later?",
        eval: (p) => checkPlayerAttribute(p, "Did this player last play in IPL in 2025 or later?")
    },
    {
        id: "gen_did_this_player_play_in_ipl_in_2026",
        cat: "era",
        tier: 2,
        ph: "Did this player play in IPL in 2026?",
        eval: (p) => checkPlayerAttribute(p, "Did this player play in IPL in 2026?")
    },
];

export default questions;
