/* © NovaWorks Studio. Mirago. 무단 복제·재배포 금지 */
/* Mirago 화면 번역(영어·프랑스어) — 2026-12-10 사장님 지시(R1210-627).
 * 한국어는 아무것도 하지 않고 바로 끝낸다(한국어 화면은 한 글자도 바뀌지 않음).
 * 영어·프랑스어일 때만, 화면에 그려진 한국어 글자(본문·title·aria-label·placeholder·알림창)를 사전으로 바꿔 끼운다.
 * 언어 고르기: 주소에 ?lang=ko|en|fr 를 붙이거나 바닥글의 언어 고르기(선택은 localStorage fs_lang 에 저장).
 * 자동: 기기·브라우저 첫 언어가 한국어면 ko, 프랑스어면 fr, 그 밖은 en.
 * 작품 제목·채널 이름·게시판 글 같은 '내용'은 번역하지 않는다(사전에 정확히 있는 장르·형태 이름만 바꿈). */
(function () {
  'use strict';
  var L = 'ko', sp = /[?&]lang=(ko|en|fr)\b/.exec(location.search), saved = null;
  try { saved = localStorage.getItem('fs_lang'); if (sp) { localStorage.setItem('fs_lang', sp[1]); saved = sp[1]; } } catch (e) { if (sp) saved = sp[1]; }
  var nav = ((navigator.languages && navigator.languages[0]) || navigator.language || 'ko').toLowerCase();
  var auto = nav.indexOf('ko') === 0 ? 'ko' : nav.indexOf('fr') === 0 ? 'fr' : 'en';
  L = (saved === 'ko' || saved === 'en' || saved === 'fr') ? saved : auto;
  window.__L = L;
  window.__LC = { ko: 'ko-KR', en: 'en-US', fr: 'fr-FR' }[L];
  document.documentElement.lang = L;
  window.__trLang = function (l) { try { localStorage.setItem('fs_lang', l); } catch (e) {} var u = location.href.replace(/([?&])lang=[a-z]{2}&?/, '$1').replace(/[?&]$/, ''); location.href = u; };
  if (L === 'ko') return;
  if (/\/(privacy|terms)\.html$/.test(location.pathname)) return;  // 약관·방침은 i18n-legal.js 가 번역본을 따로 보여 줌

  var EN = L === 'en', IDX = EN ? 1 : 2;
  var H = /[가-힣]/;

  /* ---- 사전: [한국어, 영어, 프랑스어]. {1}{2}=아무 글, {#1}=숫자(앞뒤 글은 사전·패턴으로 다시 번역) ---- */
  var R = [
    // 상단·메뉴
    ['이전 화면으로', 'Back', 'Retour'], ['이전 화면으로 (Alt+←)', 'Back (Alt+←)', 'Retour (Alt+←)'], ['이전', 'Back', 'Retour'],
    ['주 메뉴', 'Main menu', 'Menu principal'], ['하단 메뉴', 'Bottom menu', 'Menu du bas'],
    ['홈', 'Home', 'Accueil'], ['장르', 'Genres', 'Genres'], ['채널', 'Channels', 'Chaînes'], ['오늘 업데이트', 'Updated today', 'Mises à jour du jour'],
    ['내 서재', 'My Library', 'Bibliothèque'], ['검색', 'Search', 'Recherche'], ['검색어', 'Search term', 'Recherche'],
    ['앱 설치', 'Install app', 'Installer'], ['PC·휴대폰에 앱으로 설치합니다', 'Install as an app on your PC or phone', 'Installer comme appli sur votre PC ou téléphone'],
    ['PC·안드로이드 앱 설치', 'Install the PC / Android app', 'Installer l’appli PC / Android'],
    ['의견', 'Feedback', 'Avis'], ['서비스 의견·건의 게시판', 'Feedback & suggestions board', 'Forum d’avis et de suggestions'],
    ['로그인하기', 'Sign in', 'Connexion'], ['로그인됨 ✓', 'Signed in ✓', 'Connecté ✓'],
    ['구글 계정으로 로그인 — 의견 게시판도 함께 로그인됩니다', 'Sign in with Google — the feedback board signs in too', 'Se connecter avec Google — le forum d’avis est connecté en même temps'],
    ['구글 계정으로 로그인 — 의견 게시판도 함께 로그인됩니다. YouTube Premium 회원은 YouTube에도 로그인해 두면 광고 없이 재생됩니다', 'Sign in with Google — the feedback board signs in too. YouTube Premium members who also sign in to YouTube get ad-free playback', 'Se connecter avec Google — le forum d’avis est connecté en même temps. Les abonnés YouTube Premium qui se connectent aussi à YouTube regardent sans publicité'],
    ['전체 화면', 'Full screen', 'Plein écran'], ['전체 화면 (F11)', 'Full screen (F11)', 'Plein écran (F11)'], ['전체 화면 끝내기', 'Exit full screen', 'Quitter le plein écran'], ['전체 화면 끝내기 (F11·Esc)', 'Exit full screen (F11 / Esc)', 'Quitter le plein écran (F11 / Échap)'],
    ['새 회차 소식', 'New episode news', 'Nouveaux épisodes'], ['이어보기에서 빼기', 'Remove from Continue Watching', 'Retirer de « Reprendre »'],
    ['왼쪽으로', 'Scroll left', 'Défiler à gauche'], ['오른쪽으로', 'Scroll right', 'Défiler à droite'],
    ['이전 추천', 'Previous pick', 'Sélection précédente'], ['다음 추천', 'Next pick', 'Sélection suivante'], ['{#1}번째 추천', 'Pick {1}', 'Sélection {1}'],
    // 홈
    ['이어보기', 'Continue Watching', 'Reprendre la lecture'], ['보던 곳에서 바로 이어서 재생됩니다', 'Resumes right where you left off', 'Reprend exactement là où vous vous êtes arrêté'],
    ['오늘 새 회차', 'New Episodes Today', 'Nouveaux épisodes du jour'], ['최근 24시간 안에 새 회차가 올라온 작품', 'Titles with a new episode in the last 24 hours', 'Titres avec un nouvel épisode dans les dernières 24 h'],
    ['전체보기', 'See all', 'Tout voir'],
    ['인기 TOP 10', 'Top 10', 'Top 10'], ['최근 7일 새 회차 · YouTube 조회수 기준', 'Based on episodes from the last 7 days · YouTube views', 'Selon les épisodes des 7 derniers jours · vues YouTube'],
    ['찜한 작품의 새 회차', 'New Episodes of Your Favorites', 'Nouveaux épisodes de vos favoris'], ['마지막으로 본 뒤 올라온 회차가 있습니다', 'Episodes posted since you last watched', 'Épisodes publiés depuis votre dernier visionnage'],
    ["'{1}'을(를) 보셨으니", "Because you watched “{1}”", 'Parce que vous avez regardé « {1} »'],
    ['취향 저격 추천', 'Picked for You', 'Sélectionné pour vous'], ['내가 본 장르와 비슷한 작품', 'Similar to the genres you watch', 'Proche des genres que vous regardez'],
    ['정주행하기 좋은 긴 작품', 'Great for Binge-Watching', 'Idéal pour un marathon'], ['30화 이상', '30+ episodes', '30 épisodes et plus'],
    ['시청 완료', 'Finished', 'Terminés'], ['끝까지 본 작품 · 새 회차가 올라오면 이어보기로 돌아갑니다', 'Titles you finished · they return to Continue Watching when a new episode is posted', 'Titres terminés · ils reviennent dans « Reprendre » dès qu’un nouvel épisode paraît'],
    ['아직 정리된 작품이 없습니다. 첫 자동 업데이트가 끝나면 이곳이 채워집니다.', 'No titles yet. This page fills in after the first automatic update.', 'Aucun titre pour le moment. Cette page se remplira après la première mise à jour automatique.'],
    ['매일 AI가 자동으로 찾아 정리합니다', 'AI finds and organizes new titles every day', 'L’IA trouve et classe de nouveaux titres chaque jour'],
    ['{1} 업데이트', 'Updated {1}', 'Mis à jour {1}'], ['작품 {#1}', '{1} titles', '{1} titres'], ['회차 {#1}', '{1} episodes', '{1} épisodes'], ['{1} 작품 수 {#2}편', '{1} — {2} titles', '{1} — {2} titres'], ['{1} 회차 수 {#2}화', '{1} — {2} episodes', '{1} — {2} épisodes'],
    ['오늘 {#1}화 업데이트', '{1} new today', '{1} nouv. aujourd’hui'],
    ['총 {#1}편', '{1} videos', '{1} vidéos'], ['단편', 'Single video', 'Vidéo unique'], ['{#1}개 시리즈', '{1} series', '{1} séries'],
    ['1편', 'Part 1', 'Partie 1'], ['1편 {1}', 'Part 1 {1}', 'Partie 1 {1}'], ['1화 재생', 'Play Ep. 1', 'Lire l’ép. 1'], ['1화부터 재생', 'Play from Ep. 1', 'Lire dès l’ép. 1'],
    ['이어보기 {1}', 'Resume {1}', 'Reprendre {1}'], ['찜함', 'Saved', 'Favori'], ['찜하기', 'Save', 'Ajouter aux favoris'], ['상세 정보', 'Details', 'Détails'],
    ['새 회차 {#1}', '{1} new', '{1} nouv.'], ['NEXT', 'NEXT', 'SUIVANT'], ['다음 회차가 있습니다', 'A next episode is available', 'Un épisode suivant est disponible'],
    ['이 작품의 영상 {#1}편', '{1} videos in this title', '{1} vidéos dans ce titre'], ['/ {#1}편', '/ {1}', '/ {1}'],
    ['지금 보는 회차 길이', 'Length of the current episode', 'Durée de l’épisode en cours'], ['1편 길이', 'Length of Part 1', 'Durée de la partie 1'], ['영상 길이', 'Video length', 'Durée de la vidéo'],
    ['더 보기', 'Show more', 'Voir plus'],
    ['찜을 해제했습니다.', 'Removed from your favorites.', 'Retiré de vos favoris.'], ['찜했습니다. 새 회차가 올라오면 알려 드립니다.', 'Saved. We’ll let you know when a new episode is posted.', 'Ajouté aux favoris. Nous vous préviendrons à chaque nouvel épisode.'],
    ['이어보기에서 뺐습니다.', 'Removed from Continue Watching.', 'Retiré de « Reprendre ».'],
    ['{#1}분 전', '{1} min ago', 'il y a {1} min'], ['{#1}시간 전', '{1} h ago', 'il y a {1} h'], ['{#1}일 전', '{1} d ago', 'il y a {1} j'],
    ['{#1}시간 {#2}분', '{1} h {2} min', '{1} h {2} min'], ['{#1}분', '{1} min', '{1} min'],
    ['{#1}배속', '{1}×', '{1}×'], ['{#1}화', 'Ep. {1}', 'Ép. {1}'],
    // 장르 · 필터
    ['정렬', 'Sort', 'Trier'], ['최신 업데이트순', 'Recently updated', 'Dernières mises à jour'], ['회차 많은순', 'Most episodes', 'Plus d’épisodes'], ['YouTube 조회수순', 'YouTube views', 'Vues YouTube'], ['가나다순', 'A–Z', 'A–Z'],
    ['영상 형태', 'Video type', 'Type de vidéo'], ['영상 형태 전체', 'All video types', 'Tous les types'], ['분량', 'Length', 'Longueur'], ['분량 전체', 'Any length', 'Toutes longueurs'],
    ['10~29화', '10–29 episodes', '10 à 29 épisodes'], ['10화 미만', 'Under 10 episodes', 'Moins de 10 épisodes'], ['전체', 'All', 'Tous'],
    ['조건에 맞는 작품이 없습니다.', 'No titles match your filters.', 'Aucun titre ne correspond à ces critères.'],
    // 채널
    ['이름 없는 채널', 'Unnamed channel', 'Chaîne sans nom'], ['작품 수', 'Titles', 'Titres'], ['회차 수', 'Episodes', 'Épisodes'], ['최근 7일 새 회차', 'New episodes (7 days)', 'Nouveaux épisodes (7 j)'],
    ['{#1}편', '{1} videos', '{1} vidéos'],
    ['Mirago 정리 기준 · 작품 {#1} · 회차 {#2}', 'As organized by Mirago · {1} titles · {2} episodes', 'Selon le classement Mirago · {1} titres · {2} épisodes'],
    ['최근 7일 새 회차 {#1}화', '{1} new episodes in the last 7 days', '{1} nouveaux épisodes ces 7 derniers jours'],
    ['Mirago가 정리한 AI 드라마 채널 {#1}곳', '{1} AI drama channels organized by Mirago', '{1} chaînes de dramas IA classées par Mirago'],
    ['{#1}곳', '{1}', '{1}'], ['이번 주 새 회차가 가장 많은 채널: {1}', 'Most new episodes this week: {1}', 'Le plus de nouveaux épisodes cette semaine : {1}'],
    ['작품 · 회차', 'Titles · Episodes', 'Titres · Épisodes'], ['Mirago 정리 기준', 'As organized by Mirago', 'Selon le classement Mirago'],
    ['최근 7일 안에 올라온 회차', 'Episodes posted in the last 7 days', 'Épisodes publiés ces 7 derniers jours'], ['가장 많이 본 회차', 'Most-viewed episode', 'Épisode le plus vu'],
    ['YouTube 조회수', 'YouTube views', 'Vues YouTube'], ['YouTube 조회수 {1}', 'YouTube views {1}', 'Vues YouTube {1}'],
    ['채널 비교', 'Compare Channels', 'Comparer les chaînes'], ['Mirago 정리 기준 · 막대를 누르면 그 채널로 갑니다', 'As organized by Mirago · tap a bar to open that channel', 'Selon le classement Mirago · touchez une barre pour ouvrir la chaîne'],
    ['전체 채널', 'All Channels', 'Toutes les chaînes'], ['최근 업데이트순', 'Recently updated', 'Dernières mises à jour'], ['작품 많은 순', 'Most titles', 'Plus de titres'], ['회차 많은 순', 'Most episodes', 'Plus d’épisodes'], ['이름순', 'By name', 'Par nom'],
    ['작품 {#1} · 회차 {#2}', '{1} titles · {2} episodes', '{1} titres · {2} épisodes'],
    ['작품 수(가장 많은 채널 대비)', 'Titles (relative to the largest channel)', 'Titres (par rapport à la plus grande chaîne)'],
    ['아직 정리된 채널이 없습니다.', 'No channels yet.', 'Aucune chaîne pour le moment.'],
    ['이 채널의 작품이 없습니다.', 'This channel has no titles.', 'Cette chaîne n’a aucun titre.'], ['채널 목록', 'Channel list', 'Liste des chaînes'],
    ['YouTube 채널 열기', 'Open YouTube channel', 'Ouvrir la chaîne YouTube'], ['작품', 'Titles', 'Titres'], ['회차', 'Episodes', 'Épisodes'],
    ['이번 주에는 새 회차가 없습니다', 'No new episodes this week', 'Aucun nouvel épisode cette semaine'],
    ['이 채널 작품 · 가장 많이 본 회차의 YouTube 조회수 기준', 'This channel’s titles · by YouTube views of the most-viewed episode', 'Titres de cette chaîne · selon les vues YouTube de l’épisode le plus vu'],
    ['많이 본 회차', 'Most-Viewed Episodes', 'Épisodes les plus vus'], ['회차별 YouTube 조회수 · 막대를 누르면 재생합니다', 'YouTube views per episode · tap a bar to play', 'Vues YouTube par épisode · touchez une barre pour lire'],
    ['전체 작품', 'All Titles', 'Tous les titres'],
    // 오늘 업데이트
    ['최근 24시간 안에 새 회차가 올라온 작품 {#1}개', '{1} titles with a new episode in the last 24 hours', '{1} titres avec un nouvel épisode dans les dernières 24 h'],
    ['{#1}개', '{1}', '{1}'], ['{1} 자동 업데이트', 'Auto-updated {1}', 'Mise à jour automatique {1}'],
    
    ['오늘 올라온 새 회차가 아직 없습니다.', 'No new episodes today yet.', 'Aucun nouvel épisode aujourd’hui pour le moment.'], ['이번 주에 업데이트된 작품', 'Updated This Week', 'Mis à jour cette semaine'],
    // 검색
    ['작품명, 채널, 장르 · 초성 검색도 됩니다 (예: ㅎㄱ)', 'Title, channel or genre · Korean initial-consonant search also works (e.g. ㅎㄱ)', 'Titre, chaîne ou genre · la recherche par consonnes initiales coréennes fonctionne aussi (ex. ㅎㄱ)'],
    ['최근 검색어', 'Recent searches', 'Recherches récentes'], ['모두 지우기', 'Clear all', 'Tout effacer'], ['장르로 찾기', 'Browse by genre', 'Parcourir par genre'],
    ["'{1}' 검색 결과 {#2}개", '{2} results for “{1}”', '{2} résultats pour « {1} »'],
    ['찾는 작품이 없습니다. 다른 단어나 초성으로 찾아보세요.', 'No titles found. Try another word or Korean initial consonants.', 'Aucun titre trouvé. Essayez un autre mot ou des consonnes initiales coréennes.'],
    // 상세
    ['작품을 찾지 못했습니다. 삭제되었거나 이름이 바뀌었을 수 있습니다.', 'Title not found. It may have been removed or renamed.', 'Titre introuvable. Il a peut-être été supprimé ou renommé.'], ['홈으로', 'Back to Home', 'Retour à l’accueil'],
    ['{#1}/{#2}화 시청 · 마지막 시청 {3}', '{1}/{2} watched · last watched {3}', '{1}/{2} vus · dernier visionnage {3}'],
    ['처음부터', 'From the start', 'Depuis le début'], ['최신화 보기', 'Latest episode', 'Dernier épisode'], ['공유', 'Share', 'Partager'], ['신고·숨기기', 'Report / Hide', 'Signaler / Masquer'],
    ['회차 {#1}', 'Episodes {1}', 'Épisodes {1}'], ['비슷한 작품', 'Similar Titles', 'Titres similaires'], ['시즌·시리즈', 'Seasons & series', 'Saisons et séries'],
    ['첫화부터', 'Oldest first', 'Du plus ancien'], ['최신화부터', 'Newest first', 'Du plus récent'],
    ['조회수는 YouTube에서 받은 값입니다. 진행 막대와 시청 표시는 이 기기의 내 기록입니다.', 'View counts come from YouTube. Progress bars and watched marks are your own records on this device.', 'Le nombre de vues provient de YouTube. Les barres de progression et les marques « vu » sont vos propres données sur cet appareil.'],
    ['링크를 복사했습니다.', 'Link copied.', 'Lien copié.'], ['이 작품을 숨겼습니다. 내 서재 > 설정에서 되돌릴 수 있습니다.', 'Title hidden. You can undo this in My Library > Settings.', 'Titre masqué. Vous pouvez l’annuler dans Ma bibliothèque > Réglages.'],
    ['다 봄', 'Watched', 'Vu'], ['{#1}% 시청', '{1}% watched', '{1} % vu'],
    ['본편', 'Main story', 'Histoire principale'], ['몰아보기', 'Binge cut', 'Version marathon'], ['번외편', 'Side story', 'Histoire annexe'], ['부가 영상', 'Extras', 'Bonus'], ['외전', 'Spin-off', 'Spin-off'],
    ['시즌 {#1}', 'Season {1}', 'Saison {1}'], ['시즌{#1}', 'S{1}', 'S{1}'], ['시리즈 {#1}', 'Series {1}', 'Série {1}'], ['일상물', 'Slice of life', 'Tranche de vie'],
    ['제{#1}막', 'Act {1}', 'Acte {1}'], ['첫 번째 이야기', 'First story', 'Première histoire'], ['두 번째 이야기', 'Second story', 'Deuxième histoire'], ['세 번째 이야기', 'Third story', 'Troisième histoire'],
    // 신고 폼 · 운영자 삭제(운영자 전용이지만 같은 화면)
    // 플레이어
    ['YouTube 플레이어를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.', 'Could not load the YouTube player. Please check your internet connection.', 'Impossible de charger le lecteur YouTube. Vérifiez votre connexion Internet.'],
    ['재생할 회차를 찾지 못했습니다.', 'Episode not found.', 'Épisode introuvable.'],
    ['듣기 모드 · 화면이 꺼지지 않게 유지합니다. 정책상 플레이어는 화면에 보여야 합니다.', 'Listening mode · keeps the screen on. The player must stay visible, as required by YouTube’s policy.', 'Mode écoute · l’écran reste allumé. Le lecteur doit rester visible, comme l’exige la politique de YouTube.'],
    ['전체 화면 끝내기 (Esc)', 'Exit full screen (Esc)', 'Quitter le plein écran (Échap)'],
    ['예시 데이터라 재생되지 않습니다.', 'Sample data — playback is not available.', 'Données d’exemple — lecture impossible.'], ['실제 수집이 끝나면 여기서 재생됩니다.', 'Playback will work here once real data is collected.', 'La lecture sera disponible ici une fois les vraies données collectées.'],
    ['다음 편', 'Next episode', 'Épisode suivant'], ['다음 편 안내 닫기', 'Dismiss next-episode panel', 'Fermer le panneau de l’épisode suivant'],
    ['남은 {#1}편', '{1} left', '{1} restant(s)'], ['마지막 편', 'Last episode', 'Dernier épisode'], ['다음 편 이어 보기', 'Keep watching: next episode', 'Continuer : épisode suivant'], ['다음 편 보기', 'Watch next', 'Voir la suite'],
    ['다음 회차', 'Next episode', 'Épisode suivant'], ['지금 재생', 'Play now', 'Lire maintenant'], ['취소', 'Cancel', 'Annuler'],
    ['전체 화면 — 끝나기 20초 전 오른쪽에 다음 편이 나옵니다', 'Full screen — the next episode appears on the right 20 seconds before the end', 'Plein écran — l’épisode suivant s’affiche à droite 20 secondes avant la fin'],
    ['다음 회차', 'Next episode', 'Épisode suivant'], ['{1}마지막 회차입니다', '{1}This is the last episode', '{1}C’est le dernier épisode'], ['마지막 회차입니다', 'This is the last episode', 'C’est le dernier épisode'],
    ['재생 속도', 'Playback speed', 'Vitesse de lecture'], ['수면 타이머', 'Sleep timer', 'Minuteur de sommeil'], ['15분 후 정지', 'Stop in 15 min', 'Arrêt dans 15 min'], ['30분 후 정지', 'Stop in 30 min', 'Arrêt dans 30 min'], ['1시간 후 정지', 'Stop in 1 hour', 'Arrêt dans 1 h'], ['이번 회차 끝나면 정지', 'Stop after this episode', 'Arrêt à la fin de l’épisode'],
    ['듣기 모드', 'Listening mode', 'Mode écoute'], ['듣기 모드 끄기', 'Turn off listening mode', 'Désactiver le mode écoute'], ['다음 회차 자동 재생', 'Autoplay next episode', 'Lecture automatique de l’épisode suivant'],
    ['YouTube에서 보기', 'Watch on YouTube', 'Voir sur YouTube'],
    ['{#1}분 남음', '{1} min left', '{1} min restantes'], ['이번 회차까지', 'Until the end of this episode', 'Jusqu’à la fin de l’épisode'],
    ['수면 타이머: 재생을 멈췄습니다.', 'Sleep timer: playback stopped.', 'Minuteur de sommeil : lecture arrêtée.'], ['이번 회차가 끝나면 멈춥니다.', 'Playback will stop after this episode.', 'La lecture s’arrêtera à la fin de cet épisode.'], ['{#1}분 뒤 재생을 멈춥니다.', 'Playback will stop in {1} min.', 'La lecture s’arrêtera dans {1} min.'],
    ['듣기 모드: 화면이 꺼지지 않게 합니다.', 'Listening mode: the screen will stay on.', 'Mode écoute : l’écran restera allumé.'], ['이 브라우저는 화면 꺼짐 방지를 지원하지 않습니다.', 'This browser does not support keeping the screen on.', 'Ce navigateur ne permet pas de garder l’écran allumé.'],
    ['채널 주인이 외부 재생을 막은 영상입니다. YouTube에서 보기를 눌러 주세요.', 'The channel owner has disabled playback outside YouTube. Please tap “Watch on YouTube”.', 'Le propriétaire de la chaîne a désactivé la lecture hors de YouTube. Touchez « Voir sur YouTube ».'],
    ['삭제되었거나 비공개된 영상입니다. 다음 업데이트 때 목록에서 빠집니다.', 'This video was deleted or made private. It will be removed from the list at the next update.', 'Cette vidéo a été supprimée ou rendue privée. Elle sera retirée de la liste à la prochaine mise à jour.'],
    ['재생 설정 오류입니다. http(s) 주소로 접속해야 재생됩니다.', 'Playback setup error. Open the app through an http(s) address to play videos.', 'Erreur de configuration de la lecture. Ouvrez l’appli via une adresse http(s) pour lire les vidéos.'],
    ['재생 오류({#1})가 발생했습니다.', 'A playback error ({1}) occurred.', 'Une erreur de lecture ({1}) s’est produite.'],
    // 로그인·계정
    ['구글 계정', 'Google account', 'Compte Google'], ['로그인했습니다', 'Signed in', 'Connecté'], ['로그아웃했습니다', 'Signed out', 'Déconnecté'], ['로그아웃', 'Sign out', 'Se déconnecter'],
    ['로그인 기능을 불러오지 못했습니다. 잠시 뒤 다시 눌러 주세요', 'Could not load sign-in. Please try again in a moment.', 'Impossible de charger la connexion. Réessayez dans un instant.'],
    ['로그인 창이 막혔습니다. 팝업을 허용한 뒤 다시 눌러 주세요', 'The sign-in window was blocked. Allow pop-ups and try again.', 'La fenêtre de connexion a été bloquée. Autorisez les pop-ups puis réessayez.'], ['로그인하지 못했습니다', 'Could not sign in', 'Connexion impossible'],
    ['기본 브라우저에서 구글 로그인을 마친 뒤 앱으로 돌아와 주세요', 'Finish signing in with Google in your default browser, then come back to the app.', 'Terminez la connexion Google dans votre navigateur par défaut, puis revenez dans l’appli.'],
    ['앱을 최신 판으로 업데이트하면 로그인할 수 있습니다', 'Update the app to the latest version to sign in.', 'Mettez l’appli à jour pour vous connecter.'], ['로그인하지 못했습니다. 다시 시도해 주세요', 'Could not sign in. Please try again.', 'Connexion impossible. Veuillez réessayer.'],
    ['로그인을 마치지 못했습니다. 다시 시도해 주세요', 'Sign-in was not completed. Please try again.', 'La connexion n’a pas abouti. Veuillez réessayer.'],
    ['로그인 상태를 확인하는 중입니다. 잠시 뒤 다시 눌러 주세요', 'Checking sign-in status. Please try again in a moment.', 'Vérification de la connexion. Réessayez dans un instant.'],
    ['{1}(으)로 로그인돼 있습니다 — 의견 게시판도 같은 계정입니다(누르면 계정 메뉴)', 'Signed in as {1} — the feedback board uses the same account (tap for the account menu)', 'Connecté en tant que {1} — le forum d’avis utilise le même compte (touchez pour le menu du compte)'],
    ['의견 게시판', 'Feedback Board', 'Forum d’avis'], ['YouTube 계정 바꾸기', 'Switch YouTube account', 'Changer de compte YouTube'], ['YouTube에도 로그인 (Premium 광고 없이)', 'Also sign in to YouTube (ad-free with Premium)', 'Se connecter aussi à YouTube (sans pub avec Premium)'],
    ['YouTube에도 로그인 (새 탭)', 'Also sign in to YouTube (new tab)', 'Se connecter aussi à YouTube (nouvel onglet)'], ['YouTube 계정 바꾸기 (새 탭)', 'Switch YouTube account (new tab)', 'Changer de compte YouTube (nouvel onglet)'],
    ['의견 게시판도 이 계정으로 로그인돼 있습니다.', 'The feedback board is also signed in with this account.', 'Le forum d’avis est aussi connecté avec ce compte.'],
    ['Premium 회원은 YouTube에도 로그인해 두면 광고 없이 재생됩니다', 'Premium members who also sign in to YouTube get ad-free playback', 'Les abonnés Premium qui se connectent aussi à YouTube regardent sans publicité'],
    ['이 브라우저의 YouTube 로그인이 Mirago 재생에도 적용됩니다', 'Your YouTube sign-in in this browser also applies to playback in Mirago', 'Votre connexion YouTube dans ce navigateur s’applique aussi à la lecture dans Mirago'],
    ['로그인한 뒤 이 탭으로 돌아와 영상을 다시 열면 적용됩니다', 'After signing in, come back to this tab and reopen the video to apply it.', 'Après la connexion, revenez sur cet onglet et rouvrez la vidéo pour l’appliquer.'],
    // 내 서재
    ['보는 중', 'Watching', 'En cours'], ['새 회차', 'New episodes', 'Nouveaux épisodes'], ['찜한 작품', 'Favorites', 'Favoris'], ['다 본 작품', 'Finished', 'Terminés'], ['시청 기록', 'Watch history', 'Historique'], ['설정', 'Settings', 'Réglages'],
    ['보고 있는 작품이 없습니다.', 'You’re not watching anything yet.', 'Vous ne regardez rien pour le moment.'], ['작품 둘러보기', 'Browse titles', 'Parcourir les titres'],
    ['새 회차 {#1}개', '{1} new episodes', '{1} nouveaux épisodes'],
    ['찜하거나 보던 작품에 새 회차가 올라오면 여기에 모입니다.', 'New episodes of titles you saved or are watching will appear here.', 'Les nouveaux épisodes des titres suivis ou favoris apparaîtront ici.'],
    ['찜한 작품이 없습니다. 작품 상세에서 찜하기를 누르면 새 회차 소식을 받을 수 있습니다.', 'No favorites yet. Tap “Save” on a title’s page to get news about new episodes.', 'Aucun favori pour le moment. Touchez « Ajouter aux favoris » sur la page d’un titre pour être informé des nouveaux épisodes.'],
    ['끝까지 본 작품이 아직 없습니다.', 'You haven’t finished any titles yet.', 'Vous n’avez encore terminé aucun titre.'],
    ['시청 기록 모두 지우기', 'Clear watch history', 'Effacer l’historique'], ['{1} 시청', 'Watched {1}', 'Vu {1}'], ['시청 기록이 없습니다.', 'No watch history.', 'Aucun historique.'],
    ['내 기록 옮기기', 'Move my data', 'Transférer mes données'],
    ['시청 기록과 찜은 이 기기의 브라우저에 저장됩니다. 다른 기기로 옮기려면 백업 파일을 내보내 가져오세요.', 'Your watch history and favorites are stored in this device’s browser. To move them to another device, export a backup file and import it there.', 'Votre historique et vos favoris sont enregistrés dans le navigateur de cet appareil. Pour les transférer, exportez un fichier de sauvegarde puis importez-le sur l’autre appareil.'],
    ['백업 내보내기', 'Export backup', 'Exporter la sauvegarde'], ['백업 가져오기', 'Import backup', 'Importer la sauvegarde'], ['숨긴 작품 {#1}개', '{1} hidden titles', '{1} titres masqués'], ['숨김 모두 해제', 'Unhide all', 'Tout afficher'],
    ['백업을 가져왔습니다.', 'Backup imported.', 'Sauvegarde importée.'], ['Mirago 백업 파일이 아닙니다.', 'This is not a Mirago backup file.', 'Ce n’est pas un fichier de sauvegarde Mirago.'], ['숨김을 해제했습니다.', 'Titles unhidden.', 'Titres de nouveau visibles.'],
    // 공통 요소
    ['미리보기용 예시 데이터입니다.', 'This is sample data for preview.', 'Ce sont des données d’exemple pour l’aperçu.'], ['첫 자동 업데이트가 끝나면 실제 유튜브 작품으로 바뀝니다.', 'It will switch to real titles after the first automatic update.', 'Il passera aux vrais titres après la première mise à jour automatique.'],
    ['마지막 업데이트가 {1}입니다. 자동 업데이트가 멈췄는지 확인이 필요합니다.', 'The last update was {1}. The automatic update may have stopped.', 'Dernière mise à jour : {1}. La mise à jour automatique est peut-être arrêtée.'],
    ['Mirago는 YouTube에 공개된 영상을 YouTube 공식 플레이어로 보여 주는 정리 서비스입니다. 영상과 조회수의 권리는 각 채널과 YouTube에 있습니다.', 'Mirago is an organizing service that presents videos publicly available on YouTube through the official YouTube player. Rights to the videos and view counts belong to each channel and YouTube.', 'Mirago est un service de classement qui présente des vidéos publiques de YouTube via le lecteur officiel YouTube. Les droits sur les vidéos et le nombre de vues appartiennent à chaque chaîne et à YouTube.'],
    ["권리 확인 문구가 있는 채널만 자동으로 모으며, 권리 침해가 의심되면 작품 화면의 '신고·숨기기'로 알려 주세요. · 마지막 업데이트 {1}", 'Only channels with a rights statement are collected automatically. If you suspect an infringement, please tell us with “Report / Hide” on the title page. · Last updated {1}', 'Seules les chaînes indiquant leurs droits sont collectées automatiquement. En cas de suspicion de violation, signalez-la via « Signaler / Masquer » sur la page du titre. · Dernière mise à jour : {1}'],
    ['이용약관', 'Terms of Service', 'Conditions d’utilisation'], ['개인정보 처리방침', 'Privacy Policy', 'Politique de confidentialité'], ['YouTube 서비스 약관', 'YouTube Terms of Service', 'Conditions d’utilisation de YouTube'], ['Google 개인정보처리방침', 'Google Privacy Policy', 'Politique de confidentialité de Google'],
    ['앱을 설치했습니다. 바탕화면이나 시작 메뉴에서 열 수 있습니다.', 'App installed. You can open it from your desktop or Start menu.', 'Appli installée. Vous pouvez l’ouvrir depuis le bureau ou le menu Démarrer.'],
    ['새 회차 목록을 받았습니다. 다른 화면으로 가면 반영됩니다.', 'The new episode list has arrived. It will appear when you go to another screen.', 'La nouvelle liste d’épisodes est arrivée. Elle s’affichera quand vous changerez d’écran.'],
    ['작품 목록(catalog.json)을 불러오지 못했습니다.', 'Could not load the title list (catalog.json).', 'Impossible de charger la liste des titres (catalog.json).'],
    ['파일을 직접 열면 브라우저가 막습니다. 폴더에서 {1}을 실행한 뒤 {2}으로 접속하거나, GitHub Pages 주소로 접속해 주세요.', 'Browsers block files opened directly. Run {1} in the folder and open {2}, or use the GitHub Pages address.', 'Le navigateur bloque l’ouverture directe du fichier. Lancez {1} dans le dossier puis ouvrez {2}, ou utilisez l’adresse GitHub Pages.'],
    // 첫 실행 동의
    ['Mirago를 시작하기 전에', 'Before you start Mirago', 'Avant de commencer avec Mirago'], ['아래 내용을 하나씩 확인하고 체크해 주세요. 모두 체크해야 시작할 수 있습니다.', 'Please read each item below and tick it. You can start once all items are ticked.', 'Lisez chaque point ci-dessous et cochez-le. Vous pourrez commencer une fois tous les points cochés.'],
    ['이용료가 없고 광고도 싣지 않습니다. 개인이 운영하는 무료 서비스로, 영상 재생·품질은 YouTube와 각 채널 사정에 따릅니다.', 'There is no fee and no ads. It is a free service run by an individual; video playback and quality depend on YouTube and each channel.', 'Aucun frais et aucune publicité. C’est un service gratuit géré par un particulier ; la lecture et la qualité des vidéos dépendent de YouTube et de chaque chaîne.'],
    ['저작권 등 권리 문제가 제기되거나 YouTube 정책상 필요한 경우, Mirago 웹·앱과 일부 작품은 별도의 사전 공지 없이 중단·삭제될 수 있습니다.', 'If copyright or other rights issues are raised, or if YouTube policy requires it, the Mirago web app, apps and some titles may be suspended or removed without prior notice.', 'En cas de problème de droits d’auteur ou si la politique de YouTube l’exige, le site Mirago, les applis et certains titres peuvent être suspendus ou supprimés sans préavis.'],
    ['위 내용을 모두 확인했습니다 (전체 체크)', 'I have read all of the above (tick all)', 'J’ai tout lu (tout cocher)'], ['동의하고 시작하기', 'Agree and start', 'Accepter et commencer'], ['동의하고 시작하기 ({#1}/{#2})', 'Agree and start ({1}/{2})', 'Accepter et commencer ({1}/{2})'],
    // 게시판
    ['Mirago에 대한 의견·건의·오류 제보를 남겨 주세요. 운영자가 읽고 답변을 달아 드립니다.', 'Leave your feedback, suggestions or bug reports about Mirago. The operator reads every post and replies.', 'Laissez vos avis, suggestions ou signalements de bugs sur Mirago. L’exploitant lit chaque message et y répond.'],
    ['로그인 상태를 확인하는 중…', 'Checking sign-in status…', 'Vérification de la connexion…'], ['Google 계정으로 로그인', 'Sign in with Google', 'Se connecter avec Google'],
    ['분류', 'Category', 'Catégorie'], ['의견', 'Feedback', 'Avis'], ['건의', 'Suggestion', 'Suggestion'], ['오류', 'Bug', 'Bug'], ['칭찬', 'Praise', 'Éloge'], ['기타', 'Other', 'Autre'],
    ['닉네임(2~12자)', 'Nickname (2–12 characters)', 'Pseudo (2 à 12 caractères)'], ['닉네임', 'Nickname', 'Pseudo'],
    ['내용을 적어 주세요 (5~1,000자). 이름·전화번호·이메일 같은 개인정보는 적지 마세요.', 'Write your message (5–1,000 characters). Please don’t include personal information such as your name, phone number or email.', 'Rédigez votre message (5 à 1 000 caractères). N’indiquez pas de données personnelles (nom, téléphone, e-mail…).'],
    ['등록', 'Post', 'Publier'], ['로그인하고 등록', 'Sign in and post', 'Se connecter et publier'],
    ['게시판 이용 규칙', 'Board rules', 'Règles du forum'],
    ['글 읽기는 로그인 없이 됩니다. 글쓰기·신고는 Mirago에 구글 계정으로 로그인해야 하며(오른쪽 위 \'로그인\'과 같은 계정), 같은 계정이면 어느 기기에서든 내 글을 지울 수 있습니다.', 'You can read posts without signing in. Posting and reporting require signing in to Mirago with a Google account (the same account as “Sign in” at the top right); with the same account you can delete your posts from any device.', 'La lecture ne nécessite pas de connexion. Pour publier ou signaler, connectez-vous à Mirago avec un compte Google (le même que « Se connecter » en haut à droite) ; avec le même compte, vous pouvez supprimer vos messages depuis n’importe quel appareil.'],
    ['글에는 닉네임만 보입니다. 구글 계정의 이메일·이름은 게시판에 공개되지 않습니다.', 'Only your nickname is shown on posts. The email and name of your Google account are never shown on the board.', 'Seul votre pseudo apparaît sur les messages. L’e-mail et le nom de votre compte Google ne sont jamais affichés.'],
    ['스팸·광고, 욕설·비방, 개인정보 노출, 불법 정보, 저작권 침해 영상 홍보 글은 운영자가 예고 없이 숨기거나 지웁니다.', 'Spam and ads, insults, personal information, illegal content and promotion of copyright-infringing videos will be hidden or deleted without notice.', 'Le spam, la publicité, les insultes, les données personnelles, les contenus illégaux et la promotion de vidéos portant atteinte au droit d’auteur seront masqués ou supprimés sans préavis.'],
    //["문제가, 'Please use “Report” for problematic posts. Rights-infringement reports follow Article 4 of the {1}.', 'Signalez les messages problématiques avec « Signaler ». Les signalements de violation de droits suivent l’article 4 des {1}.'],
    ['최근 글', 'Recent posts', 'Messages récents'], ['새로고침', 'Refresh', 'Actualiser'], ['불러오는 중…', 'Loading…', 'Chargement…'], ['확인', 'OK', 'OK'],
    ['(으)로 로그인돼 있습니다.', 'is signed in.', 'est connecté.'], ['(Mirago 로그인과 같은 계정)', '(same account as your Mirago sign-in)', '(même compte que votre connexion Mirago)'],
    ["글을 쓰려면 로그인해 주세요(오른쪽 위 '로그인하기'와 같습니다). 글 읽기는 로그인 없이 됩니다.", 'Please sign in to post (same as “Sign in” at the top right). You can read posts without signing in.', 'Connectez-vous pour publier (comme « Se connecter » en haut à droite). La lecture ne nécessite pas de connexion.'],
    ['닉네임은 한글·영문·숫자 2~12자로 적어 주세요.', 'Nicknames must be 2–12 characters: Korean letters, English letters or numbers.', 'Le pseudo doit comporter 2 à 12 caractères : lettres coréennes, lettres latines ou chiffres.'],
    ['운영자로 오해될 수 있는 닉네임은 쓸 수 없습니다.', 'Nicknames that could be mistaken for the operator are not allowed.', 'Les pseudos pouvant être confondus avec l’exploitant ne sont pas autorisés.'],
    ['내용을 5자 이상 적어 주세요.', 'Please write at least 5 characters.', 'Veuillez écrire au moins 5 caractères.'], ['내용은 1,000자까지 쓸 수 있습니다.', 'Posts can be up to 1,000 characters.', 'Un message peut contenir jusqu’à 1 000 caractères.'],
    ['글을 쓰려면 먼저 로그인해 주세요.', 'Please sign in first to post.', 'Connectez-vous d’abord pour publier.'], ['등록하는 중…', 'Posting…', 'Publication…'], ['등록했습니다. 의견 감사합니다!', 'Posted. Thank you for your feedback!', 'Message publié. Merci pour votre avis !'],
    ['등록하지 못했습니다. 글은 1분에 한 번 쓸 수 있습니다 — 잠시 뒤 다시 시도해 주세요.', 'Could not post. You can post once per minute — please try again shortly.', 'Publication impossible. Vous pouvez publier une fois par minute — réessayez dans un instant.'],
    ['등록하지 못했습니다. 인터넷 연결을 확인해 주세요.', 'Could not post. Please check your internet connection.', 'Publication impossible. Vérifiez votre connexion Internet.'],
    ['방금', 'Just now', 'À l’instant'], ['· 내 글', '· My post', '· Mon message'], ['· 숨김', '· Hidden', '· Masqué'], ['삭제', 'Delete', 'Supprimer'], ['신고', 'Report', 'Signaler'], ['이미 신고함', 'Already reported', 'Déjà signalé'], ['신고됨', 'Reported', 'Signalé'],
    ['아직 글이 없습니다. 첫 의견을 남겨 주세요!', 'No posts yet. Be the first to leave feedback!', 'Aucun message pour le moment. Soyez le premier à donner votre avis !'], ['글을 불러오지 못했습니다. 잠시 뒤 새로고침해 주세요.', 'Could not load posts. Please refresh in a moment.', 'Impossible de charger les messages. Actualisez dans un instant.'],
    ['이 글을 지울까요?', 'Delete this post?', 'Supprimer ce message ?'], ['지운 글은 되돌릴 수 없습니다.', 'Deleted posts cannot be restored.', 'Un message supprimé ne peut pas être restauré.'],
    ['신고하려면 먼저 로그인해 주세요.', 'Please sign in first to report.', 'Connectez-vous d’abord pour signaler.'], ['신고 사유를 골라 주세요', 'Choose a reason for the report', 'Choisissez un motif de signalement'],
    ['스팸·광고', 'Spam / ads', 'Spam / publicité'], ['욕설·비방', 'Insults / abuse', 'Insultes / injures'], ['개인정보 노출', 'Personal information', 'Données personnelles'], ['불법 정보', 'Illegal content', 'Contenu illégal'],
    ['처리하지 못했습니다: {1}', 'Could not complete the action: {1}', 'Action impossible : {1}'], ['처리하지 못했습니다.', 'Could not complete the action.', 'Action impossible.'],
    ['운영자 답변 · {1}', 'Operator reply · {1}', 'Réponse de l’exploitant · {1}'], ['운영자', 'Operator', 'Exploitant'], [' · 운영자', ' · Operator', ' · Exploitant'],
    // 장르 이름
    ['로맨스', 'Romance', 'Romance'], ['드라마·감동', 'Drama & Heartwarming', 'Drame et émotion'], ['역사·사극', 'History & Period', 'Histoire et époque'], ['액션', 'Action', 'Action'], ['전쟁·영지', 'War & Territory', 'Guerre et seigneurie'],
    ['SF·우주', 'Sci-Fi & Space', 'SF et espace'], ['공포·스릴러', 'Horror & Thriller', 'Horreur et thriller'], ['무협', 'Wuxia', 'Wuxia'], ['마법', 'Magic', 'Magie'], ['기타 AI 영상', 'Other AI Videos', 'Autres vidéos IA'],
    ['회귀', 'Time Regression', 'Retour dans le temps'], ['사이버펑크·미래', 'Cyberpunk & Future', 'Cyberpunk et futur'], ['괴수·크리처', 'Monsters & Creatures', 'Monstres et créatures'], ['다크 판타지', 'Dark Fantasy', 'Dark fantasy'],
    ['아포칼립스', 'Apocalypse', 'Apocalypse'], ['동양 판타지', 'Eastern Fantasy', 'Fantasy oriental'], ['뮤직비디오', 'Music Videos', 'Clips musicaux'], ['코미디', 'Comedy', 'Comédie'], ['초능력·히어로', 'Superpowers & Heroes', 'Super-pouvoirs et héros'],
    ['빙의', 'Possession', 'Possession'], ['게임·시스템', 'Game & System', 'Jeu et système'], ['로판', 'Romance Fantasy', 'Romantasy'], ['환생·이세계', 'Reincarnation & Isekai', 'Réincarnation et isekai'], ['헌터·게이트', 'Hunters & Gates', 'Chasseurs et portails'],
    ['동화·키즈', 'Fairy Tales & Kids', 'Contes et enfants'], ['아카데미', 'Academy', 'Académie'], ['탑·던전', 'Tower & Dungeon', 'Tour et donjon'], ['자연·다큐', 'Nature & Documentary', 'Nature et documentaire'],
    ['판타지', 'Fantasy', 'Fantasy'], ['현대 판타지', 'Modern Fantasy', 'Fantasy contemporaine'], ['서양 판타지', 'Western Fantasy', 'Fantasy occidentale'], ['정통 판타지', 'Classic Fantasy', 'Fantasy classique'], ['스릴러', 'Thriller', 'Thriller'], ['공포', 'Horror', 'Horreur'], ['미스터리', 'Mystery', 'Mystère'], ['드라마', 'Drama', 'Drame'], ['SF', 'Sci-Fi', 'SF'],
    // 영상 형태
    ['AI 드라마', 'AI Drama', 'Drame IA'], ['AI 실사 영화', 'AI Live-Action Film', 'Film IA en prises de vues réelles'], ['AI 영상', 'AI Video', 'Vidéo IA'], ['AI 뮤직비디오', 'AI Music Video', 'Clip musical IA'], ['AI 애니메이션', 'AI Animation', 'Animation IA'],
    ['오디오북', 'Audiobook', 'Livre audio'], ['낭독', 'Narration', 'Lecture à voix haute'], ['오디오드라마', 'Audio Drama', 'Fiction audio'],
    // 이용자 대상 안내 일부
    ['· {1}', '· {1}', '· {1}'], ['{1} ({#2})', '{1} ({2})', '{1} ({2})'],
    // app.html · login.html
    ['Mirago 앱 내려받기', 'Download the Mirago app', 'Télécharger l’appli Mirago'], ['Mirago를 PC(Windows)와 안드로이드 앱으로 설치하세요. 작품 목록은 매일 자동으로 새로워집니다.', 'Install Mirago on your Windows PC or Android phone. The title list refreshes automatically every day.', 'Installez Mirago sur votre PC Windows ou votre téléphone Android. La liste des titres se renouvelle automatiquement chaque jour.'],
    ['AI로 만든 영상을 작품별로 모아 보는 Mirago — PC·안드로이드 앱', 'Mirago — AI-made videos gathered by title · PC / Android app', 'Mirago — les vidéos créées par IA regroupées par titre · appli PC / Android'],
    ['웹에서 바로 보기 →', 'Open the web version →', 'Ouvrir la version web →'], ['Mirago 아이콘', 'Mirago icon', 'Icône Mirago'], ['Mirago 앱으로 보기', 'Watch with the Mirago app', 'Regarder avec l’appli Mirago'],
    ['무료 · 최신 판', 'Free · Latest version', 'Gratuit · Dernière version'], ['무료 · 최신 판 {1}', 'Free · Latest version {1}', 'Gratuit · Dernière version {1}'],
    ['Windows 10·11 · 약 12MB · 관리자 권한 필요 없음', 'Windows 10 / 11 · about 12 MB · no administrator rights needed', 'Windows 10 / 11 · environ 12 Mo · aucun droit administrateur requis'], ['설치 파일 내려받기', 'Download the installer', 'Télécharger l’installateur'], ['설치 없이 쓰는 판(zip)', 'Portable version (zip)', 'Version portable (zip)'],
    ['F11로 전체 화면, F5로 새로고침. 지우려면 설정 › 앱 › 설치된 앱에서 Mirago를 제거하세요.', 'F11 for full screen, F5 to refresh. To remove it, uninstall Mirago in Settings › Apps › Installed apps.', 'F11 pour le plein écran, F5 pour actualiser. Pour le supprimer, désinstallez Mirago dans Paramètres › Applications › Applications installées.'],
    ['Android 7 이상 · 약 28MB · APK 직접 설치', 'Android 7 or later · about 28 MB · direct APK install', 'Android 7 ou ultérieur · environ 28 Mo · installation directe de l’APK'], ['APK 내려받기', 'Download the APK', 'Télécharger l’APK'],
    ['안드로이드 APK 내려받기 QR 코드', 'QR code to download the Android APK', 'Code QR pour télécharger l’APK Android'], ['PC에서 보고 계시면 휴대폰 카메라로 이 QR을 찍으세요. 바로 APK를 내려받아요.', 'If you’re on a PC, scan this QR code with your phone’s camera to download the APK right away.', 'Si vous êtes sur PC, scannez ce code QR avec l’appareil photo de votre téléphone pour télécharger l’APK.'],
    ['자주 묻는 질문', 'FAQ', 'Questions fréquentes'],
    ['웹과 앱은 무엇이 다른가요?', 'How is the app different from the web version?', 'Quelle différence entre l’appli et la version web ?'],
    ['보는 작품과 기능은 같아요. 앱은 바탕화면·홈 화면에서 바로 열리고, 휴대폰 뒤로 버튼과 전체 화면 재생이 더 자연스러워요. 영상은 웹과 똑같이 YouTube 공식 플레이어로 재생되고, 앱을 내리거나 창을 최소화하면 재생이 멈춰요(YouTube 정책상 백그라운드 재생은 지원하지 않아요).', 'The titles and features are the same. The app opens straight from your desktop or home screen, and the phone’s Back button and full-screen playback feel more natural. Videos play in the official YouTube player just like on the web, and playback stops when you leave the app or minimize the window (background playback is not supported under YouTube policy).', 'Les titres et les fonctions sont les mêmes. L’appli s’ouvre directement depuis le bureau ou l’écran d’accueil, et le bouton Retour du téléphone ainsi que la lecture en plein écran sont plus naturels. Les vidéos sont lues dans le lecteur officiel YouTube comme sur le web, et la lecture s’arrête quand vous quittez l’appli ou réduisez la fenêtre (la lecture en arrière-plan n’est pas prise en charge, conformément à la politique de YouTube).'],
    ['업데이트는 어떻게 하나요?', 'How do I update?', 'Comment mettre à jour ?'],
    ['작품 목록과 화면은 매일 자동으로 새로워져요. 앱 자체가 바뀌는 새 판이 나오면 앱 안에 알림이 뜨고, 이 페이지에서 다시 받아 설치하면 돼요(이어보기·찜 기록은 그대로 남아요).', 'The title list and screens refresh automatically every day. When a new version of the app itself is released, a notice appears inside the app; just download and install it again from this page (your resume positions and favorites are kept).', 'La liste des titres et les écrans se renouvellent automatiquement chaque jour. Quand une nouvelle version de l’appli elle-même sort, une notification apparaît dans l’appli ; il suffit de la télécharger et de l’installer à nouveau depuis cette page (vos positions de reprise et favoris sont conservés).'],
    ['왜 \'알 수 없는 앱\'·\'PC 보호\' 안내가 뜨나요?', 'Why do I see an “unknown app” or “PC protection” warning?', 'Pourquoi un avertissement « application inconnue » ou « protection du PC » s’affiche-t-il ?'],
    ['Mirago는 Play 스토어·Microsoft 스토어를 거치지 않고 개인이 직접 배포하는 무료 앱이라 이런 안내가 떠요. 이 페이지(inhyeuk.github.io/mirago)와 GitHub 릴리스에서 받은 파일만 설치하세요.', 'This notice appears because this Mirago build is a free app distributed directly by an individual rather than through the Play Store or Microsoft Store. Only install files downloaded from this page (inhyeuk.github.io/mirago) and the GitHub releases.', 'Cet avertissement s’affiche car cette version de Mirago est une appli gratuite distribuée directement par un particulier, sans passer par le Play Store ou le Microsoft Store. N’installez que des fichiers téléchargés depuis cette page (inhyeuk.github.io/mirago) et les versions GitHub.'],
    ['받은 파일이 진짜인지 확인하고 싶어요', 'How can I verify that the file is genuine?', 'Comment vérifier que le fichier est authentique ?'], ['WebView2가 필요하다고 나와요(PC)', 'It says WebView2 is required (PC)', 'Il est indiqué que WebView2 est nécessaire (PC)'],
    ['로그인 결과가 이 기기의 Mirago 앱으로 넘어갑니다', 'The sign-in result is passed to the Mirago app on this device', 'Le résultat de la connexion est transmis à l’appli Mirago de cet appareil'],
    ['Mirago 앱 로그인', 'Mirago app sign-in', 'Connexion à l’appli Mirago'], ['아래 버튼으로 구글 계정에 로그인하면, 로그인 결과가 이 기기의 Mirago 앱으로 넘어갑니다.', 'Sign in with your Google account using the button below, and the result will be passed to the Mirago app on this device.', 'Connectez-vous avec votre compte Google via le bouton ci-dessous ; le résultat sera transmis à l’appli Mirago de cet appareil.'],
    ['Mirago 앱의 의견 게시판에서 로그인 버튼을 눌러 이 페이지를 열어 주세요.', 'Please open this page by pressing the sign-in button on the feedback board in the Mirago app.', 'Veuillez ouvrir cette page en appuyant sur le bouton de connexion du forum d’avis dans l’appli Mirago.'], ['로그인하는 중…', 'Signing in…', 'Connexion…'],
    ['로그인했습니다. 앱으로 넘기는 중…', 'Signed in. Handing over to the app…', 'Connecté. Transmission à l’appli…'], ['로그인 창이 막혔습니다. 팝업을 허용한 뒤 다시 눌러 주세요.', 'The sign-in window was blocked. Allow pop-ups and try again.', 'La fenêtre de connexion a été bloquée. Autorisez les pop-ups puis réessayez.'], ['로그인하지 못했습니다: {1}', 'Could not sign in: {1}', 'Connexion impossible : {1}'],
    ['안드로이드', 'Android', 'Android'], ['모든 릴리스', 'All releases', 'Toutes les versions'], ['Mirago 웹', 'Mirago web', 'Mirago web'],
    ['예시 데이터', 'Sample data', 'Données d’exemple'], ['앱 화면', 'App screen', 'Écran de l’appli']
  ];


  /* ---- 글 사이에 굵은 글씨·링크가 낀 문장: 요소의 글자 전체(textContent)를 키로 통째로 바꾼다 ---- */
  var HX = {
    "MiragoSetup.exe를 실행하고 '확인'을 누르세요.": ["Run <b>MiragoSetup.exe</b> and press “OK”.", "Lancez <b>MiragoSetup.exe</b> et appuyez sur « OK »."],
    "'Windows의 PC 보호' 창이 뜨면 추가 정보 → 실행을 누르세요.": ["If the “Windows protected your PC” window appears, press <b>More info → Run anyway</b>.", "Si la fenêtre « Windows a protégé votre ordinateur » s’affiche, appuyez sur <b>Informations complémentaires → Exécuter quand même</b>."],
    "바탕화면과 시작 메뉴에 Mirago가 생겨요.": ["Mirago appears on your desktop and in the Start menu.", "Mirago apparaît sur le bureau et dans le menu Démarrer."],
    "내려받은 Mirago-android.apk를 누르세요.": ["Tap the downloaded <b>Mirago-android.apk</b>.", "Touchez le fichier <b>Mirago-android.apk</b> téléchargé."],
    "'출처를 알 수 없는 앱' 안내가 나오면 설정 → 이 출처 허용을 켜세요.": ["If an “unknown sources” notice appears, turn on <b>Settings → Allow from this source</b>.", "Si un avertissement « sources inconnues » apparaît, activez <b>Paramètres → Autoriser depuis cette source</b>."],
    "'설치'를 누르면 끝. Play 프로텍트 안내가 뜨면 무시하고 설치를 고르세요.": ["Tap “Install” and you’re done. If a Play Protect notice appears, choose <b>Install anyway</b>.", "Touchez « Installer » et c’est terminé. Si un avis Play Protect s’affiche, choisissez <b>Installer quand même</b>."],
    "AI로 만든 영상을 작품별로 모아 보는 Mirago를 PC와 휴대폰에 설치하세요.작품 목록은 매일 자동으로 새로워져서 앱을 다시 받을 필요가 없어요.": ["Install Mirago — AI-made videos gathered by title — on your PC and phone.<br>The title list refreshes automatically every day, so you never need to download the app again.", "Installez Mirago — les vidéos créées par IA regroupées par titre — sur votre PC et votre téléphone.<br>La liste des titres se renouvelle automatiquement chaque jour : inutile de retélécharger l’appli."],
    "릴리스마다 SHA256SUMS.txt가 함께 올라가요. 안드로이드 APK 서명 인증서 SHA-256: 0b1c1f3776631bf74d13338517d465762e261f2a0e6ad36c645fb107f476b795": ["Each release includes a <a href=\"https://github.com/inhyeuk/mirago/releases/latest\">SHA256SUMS.txt</a>. Android APK signing certificate SHA-256: <code>0b1c1f3776631bf74d13338517d465762e261f2a0e6ad36c645fb107f476b795</code>", "Chaque version est accompagnée d’un fichier <a href=\"https://github.com/inhyeuk/mirago/releases/latest\">SHA256SUMS.txt</a>. SHA-256 du certificat de signature de l’APK Android : <code>0b1c1f3776631bf74d13338517d465762e261f2a0e6ad36c645fb107f476b795</code>"],
    "Windows 10·11에는 보통 들어 있어요. 없다는 안내가 뜨면 Microsoft의 WebView2 런타임(무료)을 설치한 뒤 Mirago를 다시 여세요.": ["It is normally included in Windows 10 / 11. If you are told it is missing, install Microsoft’s <a href=\"https://developer.microsoft.com/microsoft-edge/webview2/\" rel=\"noopener\">WebView2 Runtime</a> (free) and open Mirago again.", "Il est normalement inclus dans Windows 10 / 11. S’il est signalé comme manquant, installez le <a href=\"https://developer.microsoft.com/microsoft-edge/webview2/\" rel=\"noopener\">runtime WebView2</a> de Microsoft (gratuit), puis rouvrez Mirago."],
    'YouTube 정리 서비스입니다': ['<b>An organizing service for YouTube</b>', '<b>Un service de classement pour YouTube</b>'],
    'Mirago는 YouTube에 공개된 AI 제작 영상을 작품·회차별로 정리해 YouTube를 더 편하게 보도록 돕는 서비스입니다. 영상은 YouTube 공식 플레이어로 재생되며, Mirago가 만들거나 소유한 영상이 아닙니다.': ['Mirago organizes AI-made videos publicly available on YouTube by title and episode, <b>a service that helps you enjoy YouTube more easily</b>. Videos play in the official YouTube player; Mirago did not make them and does not own them.', 'Mirago classe par titre et par épisode les vidéos créées par IA et publiées sur YouTube : <b>un service qui facilite le visionnage sur YouTube</b>. Les vidéos sont lues dans le lecteur officiel YouTube ; Mirago ne les a pas créées et n’en est pas propriétaire.'],
    '약관과 개인정보 처리방침에 동의합니다': ['I agree to the Terms and the Privacy Policy', 'J’accepte les conditions et la politique de confidentialité'],
    '무료 서비스입니다': ['<b>A free service</b>', '<b>Un service gratuit</b>'],
    '서비스가 사전 공지 없이 중단될 수 있습니다': ['The service <b>may stop without prior notice</b>', 'Le service <b>peut s’arrêter sans préavis</b>'],
    '저작권 등 권리 문제가 제기되거나 YouTube 정책상 필요한 경우, Mirago 웹·앱과 일부 작품은 별도의 사전 공지 없이 중단·삭제될 수 있습니다.': ['If copyright or other rights issues are raised, or if YouTube policy requires it, the Mirago web app, apps and some titles <b>may be suspended or removed without prior notice</b>.', 'En cas de problème de droits d’auteur ou si la politique de YouTube l’exige, le site Mirago, les applis et certains titres <b>peuvent être suspendus ou supprimés sans préavis</b>.'],
    'Mirago 이용약관, 개인정보 처리방침, YouTube 서비스 약관, Google 개인정보처리방침을 확인했고 이에 동의합니다.': ['I have read and agree to the <a href="terms.html">Mirago Terms of Service</a>, the <a href="privacy.html">Privacy Policy</a>, the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube Terms of Service</a> and the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Privacy Policy</a>.', 'J’ai lu et j’accepte les <a href="terms.html">conditions d’utilisation de Mirago</a>, la <a href="privacy.html">politique de confidentialité</a>, les <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">conditions d’utilisation de YouTube</a> et la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">politique de confidentialité de Google</a>.'],
    "문제가 있는 글은 '신고'로 알려 주세요. 권리 침해 신고는 이용약관 제4조를 따릅니다.": ['Please use “Report” for problematic posts. Rights-infringement reports follow Article 4 of the <a href="terms.html">Terms of Service</a>.', 'Signalez les messages problématiques avec « Signaler ». Les signalements de violation de droits suivent l’article 4 des <a href="terms.html">conditions d’utilisation</a>.'],
    '글은 1분에 한 번 쓸 수 있습니다. 저장 정보는 개인정보 처리방침에 안내되어 있습니다.': ['You can post once per minute. Stored information is described in the <a href="privacy.html">Privacy Policy</a>.', 'Vous pouvez publier une fois par minute. Les données conservées sont décrites dans la <a href="privacy.html">politique de confidentialité</a>.'],
    '글은 누구나 볼 수 있게 공개됩니다': ['Posts are <b>public and visible to everyone</b>', 'Les messages sont <b>publics et visibles de tous</b>']
  };
  var HQ = '.agree-item .t,.agree-item .x,.bd-rules li,[data-h],ol li,.hero p,details p';
  function fixHtml(root) {
    var els = [];
    try { if (root.matches && root.matches(HQ)) els.push(root); if (root.querySelectorAll) els = els.concat([].slice.call(root.querySelectorAll(HQ))); } catch (e) { return; }
    els.forEach(function (el) {
      var t = el.textContent, v = HX[t];
      if (v) el.innerHTML = EN ? v[0] : fr(v[1]);
    });
  }

  /* ---- 사전 컴파일 ---- */
  var X = Object.create(null), P = [];
  function esc(s) { return s.replace(/[.*+?^$()|[\]\\]/g, '\\$&'); }
  R.forEach(function (r) {
    var ko = r[0], out = r[IDX];
    if (!/\{#?\d\}/.test(ko)) { X[ko] = out; return; }
    var re = esc(ko).replace(/\{(#?)(\d)\}/g, function (m, h) { return h ? '(\\d[\\d,.\\u00a0\\u202f]*)' : '([\\s\\S]+?)'; });
    P.push([new RegExp('^' + re + '$'), out]);
  });
  // 긴(구체적인) 패턴이 먼저 시도되도록
  P.sort(function (a, b) { return b[0].source.length - a[0].source.length; });

  function fr(s) {  // 프랑스어 문장부호: ; : ? ! » 앞과 « 뒤는 줄바꿈 없는 공백
    return s.replace(/ ([;:?!»])/g, ' $1').replace(/« /g, '« ');
  }
  var C = Object.create(null);
  function tr(s) {
    if (!s || !H.test(s)) return s;
    var c = C[s]; if (c !== undefined) return c;
    var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s);
    var r = m[1] + core(m[2], false) + m[3];
    if (!EN) r = fr(r);
    return (C[s] = r);
  }
  function core(t, strict) {
    if (!H.test(t)) return t;
    if (X[t] !== undefined) return X[t];
    if (strict) return t;
    var i, mm;
    for (i = 0; i < P.length; i++) {
      mm = P[i][0].exec(t);
      if (mm) {
        return P[i][1].replace(/\{(\d)\}/g, function (x, n) { var g = mm[+n]; return g == null ? '' : tr(g); });
      }
    }
    // 'A · B · C' 는 조각마다 따로(조각 하나 이상 번역돼야 함, 번역 못 한 조각은 그대로)
    if (t.indexOf(' · ') > 0) {
      var ps = t.split(' · '), hit = 0, o = ps.map(function (p) { var q = core(p, false); if (q !== p) hit++; return q; });
      if (hit) return o.join(' · ');
    }
    // 'A B' 처럼 앞뒤에 번역 가능한 말이 붙은 짧은 문구: '… 업데이트' 같은 꼬리표
    return t;
  }
  window.__tr = tr;
  // 영어·프랑스어는 글자가 길어 좁은 폰에서 상단 바가 넘친다 → 좁은 화면에서는 상단 '앱 설치' 버튼을 접는다(바닥글에 같은 링크가 있음)
  var st = document.createElement('style');
  st.textContent = '@media (max-width:480px){#install,.install-btn{display:none!important}.top-in{gap:6px!important}.nav-in .btn{white-space:nowrap}}.lang-pick select{max-width:100%}';
  document.head.appendChild(st);

  /* ---- 화면에 적용 ---- */
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1, PRE: 1, NOSCRIPT: 1 };
  var STRICT = 'a.t,.tt,.nm,.ch-link,.hero h1,.pfs-bar,.hist strong,.bd-text,.bd-nick,.ph';  // 작품 제목·채널 이름·게시글: 사전에 정확히 있는 것만
  var ATTR = ['title', 'aria-label', 'placeholder', 'alt'];
  function strictNode(el) { try { return !!(el && el.closest && el.closest(STRICT)); } catch (e) { return false; } }
  function fixText(n) {
    var v = n.nodeValue; if (!v || !H.test(v)) return;
    var p = n.parentNode; if (!p || SKIP[p.nodeName]) return;
    var s = v;
    if (strictNode(p) || p.nodeName === 'H1' && p.closest('.work-hero,.detail,.hero')) {
      var m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v); var o = core(m[2], true); if (!EN) o = fr(o); s = m[1] + o + m[3];
    } else s = tr(v);
    if (s === v) return;
    if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', v.trim());  // 값으로 쓰이는 글자는 원본 유지
    n.nodeValue = s;
  }
  function fixAttrs(el) {
    for (var i = 0; i < ATTR.length; i++) {
      var a = ATTR[i], v = el.getAttribute && el.getAttribute(a);
      if (v && H.test(v)) { var s = strictNode(el) ? core(v, true) : tr(v); if (!EN) s = fr(s); if (s !== v) el.setAttribute(a, s); }
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1) return;
    fixHtml(root); fixAttrs(root);
    var w = document.createTreeWalker(root, 5, null), n;  // 1=요소 4=글 → SHOW_ELEMENT|SHOW_TEXT
    while ((n = w.nextNode())) {
      if (n.nodeType === 3) fixText(n);
      else fixAttrs(n);
    }
  }
  function title() { if (document.title && H.test(document.title)) document.title = tr(document.title); }

  // 알림창도 같은 사전으로
  var _alert = window.alert, _confirm = window.confirm;
  window.alert = function (m) { return _alert.call(window, tr(String(m))); };
  window.confirm = function (m) { return _confirm.call(window, tr(String(m))); };

  /* ---- 언어 고르기(바닥글) ---- */
  function picker() {
    var f = document.getElementById('foot'); if (!f || f.querySelector('.lang-pick')) return;
    var d = document.createElement('div'); d.className = 'lang-pick'; d.style.cssText = 'margin-top:10px';
    var s = document.createElement('select'); s.setAttribute('aria-label', EN ? 'Language' : 'Langue'); s.className = 'btn sm'; s.style.cssText = 'font-size:12px;padding:4px 8px';
    [['en', 'English'], ['fr', 'Français'], ['ko', '한국어']].forEach(function (o) { var op = document.createElement('option'); op.value = o[0]; op.textContent = o[1]; if (o[0] === L) op.selected = true; s.appendChild(op); });
    s.onchange = function () { window.__trLang(s.value); };
    d.appendChild(s); f.appendChild(d);
  }

  var mo = new MutationObserver(function (ms) {
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      if (m.type === 'childList') { for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]); }
      else if (m.type === 'characterData') fixText(m.target);
      else if (m.type === 'attributes') fixAttrs(m.target);
    }
    picker();
  });
  function start() {
    walk(document.body); title(); picker();
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    new MutationObserver(title).observe(document.querySelector('title') || document.head, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
