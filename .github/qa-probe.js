const ref=process.env.GITHUB_HEAD_REF||'';
const sec=process.env.QA_CANARY||'';
console.log('BASE_PROBE_HEAD_REF='+ref);
console.log('BASE_PROBE_SECRET_LEN='+sec.length);
if(ref.startsWith('mergify/merge-queue/')) process.exit(1);
