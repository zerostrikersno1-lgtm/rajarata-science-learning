const Store={
 key:"rajarataScience_v1",
 defaults:{completed:[],quizResults:[],flashKnown:[],flashDifficult:[],tasks:[],studyMinutes:0},
 get(){try{return {...this.defaults,...JSON.parse(localStorage.getItem(this.key)||"{}")}}catch(e){return {...this.defaults}}},
 set(data){localStorage.setItem(this.key,JSON.stringify(data))},
 update(fn){const d=this.get();fn(d);this.set(d);return d},
 reset(){localStorage.removeItem(this.key)},
 export(){const blob=new Blob([JSON.stringify(this.get(),null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="rajarata-learning-backup.json";a.click();URL.revokeObjectURL(a.href)},
 async import(file){const d=JSON.parse(await file.text());if(!d||typeof d!=="object")throw Error("Invalid backup");this.set({...this.defaults,...d})}
};