import { Pipe, PipeTransform } from "@angular/core";  
import { RefDemoEntity } from "@core/models/ref-demo-entity/ref-demo-entity.model";

@Pipe({
    name: 'RefDemoEntitySelectListTableFilter'
})
export class RefDemoEntitySelectListTableFilterPipe implements PipeTransform {
    
    transform(refDemoEntityList: Array<RefDemoEntity>, libelleFilter: string, codeFilter: string): Array<RefDemoEntity> {

        if (libelleFilter || codeFilter) {
            return refDemoEntityList.filter( (refDemoEntity) => {
                //add every attrib you need to find 
                return  (libelleFilter && !this.isBlank(libelleFilter) && refDemoEntity.libelle.toLowerCase().includes(libelleFilter.toLowerCase())
                 || (codeFilter && !this.isBlank(libelleFilter)  && refDemoEntity.code.toLowerCase().includes(codeFilter.toLowerCase()))) 
            });
        }
        
        return refDemoEntityList;
    }
    isBlank(str) {
        return (!str || /^\s*$/.test(str));
    }
}

