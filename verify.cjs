const vm=require('node:vm'),assert=require('node:assert/strict');
const script=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
const nodes={},document={getElementById:id=>nodes[id]??={children:[],insertAdjacentHTML(){}}, querySelector:()=>({}),querySelectorAll:()=>[]};
const ctx=vm.createContext({document});
vm.runInContext(script,ctx);
function check(m,i,values,expected){
 document.querySelectorAll=s=>s==='input'?values.map(valueAsNumber=>({valueAsNumber})):[];
 vm.runInContext('openMode('+m+');k='+i+';build()',ctx);
 const nums=[...nodes.answer.innerHTML.matchAll(/<strong>(\S+)/g)].map(r=>Number(r[1]));
 assert.equal(nums.length,expected.length);
 expected.forEach((x,j)=>assert.ok(Math.abs(nums[j]/x-1)<1e-6,nums+' vs '+expected));
}
[[.00125,5/3],[1/2400,.625],[.00015625,5/48],[1/9600,25/384]].forEach((pair,i)=>check(0,i,[2,i%2?5:10,200000,80000000],pair));
check(1,0,[1,1.54,1,2,4,50,1440],[316.8,6.336,.44,.88]);
check(2,0,[12,6,3,12,6,3],[36,31.961307]);
[[2,3],[5,1000],[1980,10],[12,18,20],[200,300],[.02,100,.2,2]].forEach((v,i)=>check(3,i,v,[[6],[49.05],[1800],[300],[450000000],[40/19.62]][i]));
console.log('12 numerical checks passed')
