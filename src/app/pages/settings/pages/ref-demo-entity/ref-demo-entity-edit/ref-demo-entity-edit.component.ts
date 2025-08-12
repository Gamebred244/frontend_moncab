import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseComponent } from '@components/base-component';
import { UploadModel } from '@core/models/base-models/upload.model';
import { RefDemoEntity } from '@core/models/ref-demo-entity/ref-demo-entity.model';
import { RefDemoEntityService } from '@core/services/ref-demo-entity/ref-demo-entity.service';
import * as moment from 'moment';
import { NzUploadChangeParam, NzUploadFile } from 'ng-zorro-antd/upload';
import { Observable, Observer, Subscription } from 'rxjs';
import { Message_RefDemoEntity_Service } from '../shared/message_ref-demo-entity_service.service';

@Component({
  selector: "app-ref-demo-entity-edit",
  templateUrl: "./ref-demo-entity-edit.component.html",
  styleUrls: ["./ref-demo-entity-edit.component.scss"],
})
export class RefDemoEntityEditComponent
  extends BaseComponent
  implements OnInit
{
  private subscription: Subscription = new Subscription();
  refDemoEntity!: RefDemoEntity;
  get _mode_ecran() {
    return this.M_RefDemoEntity_S.modeEcran;
  }
  upDownIcon = false;
  //start declaration list
  //start declaration list
  radioList: { name: string; displayText: string; }[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  conventionList: any[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  parametresList: any[] = [];
  //end declaration list
  //start declaration form
  //end declaration list
  //start declaration form
  //end declaration list
  //start declaration form
  refDemoEntityForm!: FormGroup;
  createForm() {
    this.refDemoEntityForm = this.fb.group({
      libelle: [null, Validators.required],
      code: [{ value: "", disabled: true }, Validators.required],
      actif: [true],
      radio: ["F"],
      textarea: [""],
      convention: [""],
      parametres: [""],
      date: [null],
      summernote: [""],
      timer: [null],
      id: [],
      checkSum: [null],
      fileName: [null],
    });
  }
  //end declaration form
  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private M_RefDemoEntity_S: Message_RefDemoEntity_Service,
    private refDemoEntityService: RefDemoEntityService
  ) {
    super();
    this.createForm();
  }

  ngOnInit() {
    if (!this.hasRole("ROLE_REF_PARAMSURVEILLANCE_WRITE")) {
      this.initData();
      this.loadrefDemoEntity();
    } else {
      this.showUnauthorizedError(true);
    }
  }

  init() {
    // this.initData();
  }

  initData() {
    this.refDemoEntity = new RefDemoEntity();
    this.radioList = [
      { name: "H", displayText: "Homme" },
      { name: "F", displayText: "Femme" },
      { name: "NONE", displayText: "Non défini" },
    ];
    this.conventionList = [];
    this.loadData(this.refDemoEntityService, "conventionList");
    this.parametresList = [];
    this.loadData(
      this.refDemoEntityService,
      "parametresList",
      null,
      this.refDemoEntityForm.controls["parametres"]
    );
    this.refDemoEntitysSelected = [];
  }

  loadrefDemoEntity() {
    const id =
      this.M_RefDemoEntity_S.modeEcran == this.mode_ecran.ECRAN
        ? this.route.snapshot.params['id']
        : this.M_RefDemoEntity_S.params.id;
    const subscription = this.refDemoEntityService
      .getRefDemoEntity(id)
      .subscribe(
        (refDemoEntity: RefDemoEntity) => {
          this.init();
          this.refDemoEntity = refDemoEntity;
          //juste for test
          const json =
            `{"refDemoEntitysSelected":[{"code":"1","id":1,"libelle":"Prélèvement à domicile <5km","selectedObject":false},{"code":"9","id":9,"libelle":"Prélèvement à domicile 5-10km","selectedObject":false} ],"timer": "30/06/2021 11:01","id":` +
            refDemoEntity.id +
            `,"fileName": "xxx.png","checkSum":"456465464","urlFile":"http://www.baidu.com/xxx.png","libelle":"test ux","code":"UXUI","actif":true,"radio":"H","textarea":"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lo",
        "summernote":"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lo","convention":{"id":200,"value":"COVID"},"parametres":[{"name":3,"displayText":"NPC"},{"name":2,"displayText":"NF"}],"date":"17/06/2021 09:34"}`;
          this.refDemoEntity = JSON.parse(json);
          this.patchValues();
        },
        (error: HttpErrorResponse) => this.handleError(error)
      );
    this.subscription.add(subscription);
  }

  patchValues() {
    if (this.refDemoEntity) {
      //patch date if is string before patch
      this.refDemoEntity.date = this.formatDate(this.refDemoEntity.date);
      this.refDemoEntity.timer = this.formatDate(this.refDemoEntity.timer);
      this.refDemoEntityForm.patchValue(this.refDemoEntity);
      //patch date
      // let date = this.formatDate(this.refDemoEntity.date)
      // this.refDemoEntityForm.controls['date'].setValue( new Date() );
      //patch checkbox
      //send multiple
      this.refDemoEntitysSelected = [
        ...this.refDemoEntity.refDemoEntitysSelected,
      ];
      this.refDemoEntityForm.controls["parametres"].setValue(
        this.patchDataCheckBoxToForm(
          this.refDemoEntity.parametres.map((a) => a.name),
          this.parametresList
        )
      );
      //patch file
      this.uploadModel.fileList=[]
      const file: NzUploadFile = {
        uid: "1",
        name: this.refDemoEntity.fileName,
        status: "done",
        url: this.refDemoEntity.urlFile,
      };
      this.uploadModel.fileList.push(file);
    }
  }
  public override toDate(date: string) {
    const parts = date.split("/");

    const dateFormat = new Date(
      parseInt(parts[2], 10),
      parseInt(parts[1], 10) - 1,
      parseInt(parts[0], 10)
    );
    return dateFormat;
  }

  updateRefDemoEntity() {
    this.validateFormrefDemoEntity(this.refDemoEntityForm);
    if (this.refDemoEntityForm.valid) {
      if (!this.hasRole("ROLE_REF_PARAMSURVEILLANCE_WRITE")) {
        this.addBusy();
        Object.assign(this.refDemoEntity, this.refDemoEntityForm.value);
        // this.refDemoEntity.unites = this.uniteSelected;
        if (this.refDemoEntityForm.controls["date"].value instanceof Date) {
          const d: Date = this.refDemoEntityForm.controls["date"].value;
          if (d && typeof d != "string") {
            // this.refDemoEntity.date = moment(d).format('DD/MM/YYYY');
            //in edit    this.resultatForm.controls['date'].setValue(this.formatDate(this.resultat.date));
            this.refDemoEntity.date = moment(d).format("DD/MM/YYYY HH:mm");
          }
        }
        //send checkbox
        this.refDemoEntity.parametres = this.convertFormCheckboxTodata(
          this.parametresList,
          this.refDemoEntityForm.controls["parametres"]
        );

        //send multiple
        this.refDemoEntity.refDemoEntitysSelected = [
          ...this.refDemoEntitysSelected,
        ];

        const subscription = this.refDemoEntityService
          .updateRefDemoEntity(this.refDemoEntity)
          .subscribe(
            () => {
              this.showInfo("common.message.update.info");
              // this.router.navigate(['/referentiel/refDemoEntity/view', this.refDemoEntity.id]);
              if (this.M_RefDemoEntity_S.modeEcran == this.mode_ecran.ECRAN) {
                this.router.navigate([
                  "/referentiel/refDemoEntity/view",
                  this.refDemoEntity.id,
                ]);
              } else {
                this.M_RefDemoEntity_S.addRefDemoEntity(this.refDemoEntity);
              }
            },
            (error: HttpErrorResponse) => this.handleError(error)
          );
        this.subscription.add(subscription);
      } else {
        this.showUnauthorizedError();
      }
    }
  }

  validateFormrefDemoEntity(form: FormGroup) {
    this.detectInvalideFormControle(form);
  }
  /* start list multiple interaction */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  refDemoEntitysSelected: Array<any> = [];
  putRefDemoEntitysList(refDemoEntitysListSelected: Array<RefDemoEntity>) {
    this.refDemoEntitysSelected = refDemoEntitysListSelected;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateRefDemoEntitysList(receivedData: any) {
    // const domaineId = this.refDemoEntitysSelected[index].id;
    // this.refDemoEntitysSelected.splice(receivedData.index, 1);
    this.refDemoEntitysSelected = receivedData.list;
    //  this.contextUtilisation.updateSelectedItems(receivedData.id);
  }
  /* end  list multiple interaction*/
  retour() {
    if (this.M_RefDemoEntity_S.modeEcran == this.mode_ecran.ECRAN) {
      this.router.navigate(["/referentiel/refDemoEntity/list"]);
    } else {
      this.M_RefDemoEntity_S.closeActionRefDemoEntity(true);
    }
  }

  // upload file
  uploadModel = new UploadModel(
    this.utilityService.uploadUrl,
    this.utilityService.getUploadHeaders()
  );
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  handleChange({ file, fileList, event }: NzUploadChangeParam): void {
    this.uploadModel.fileList = fileList;
    if (file.status === "removed") {
      this.refDemoEntityForm.patchValue({ checkSum: null, fileName: null });
      this.uploadModel.fileAlreadyUploaded = false;
    }
    if (file.status === "done") {
      this.uploadModel.isUploadLoading = true;
      this.uploadModel.fileAlreadyUploaded = true;
      this.refDemoEntityForm.patchValue({
        checkSum: file.response.checksumValue,
        fileName: file.name,
      });
      // this.msg.success(`${file.name} fichier chargé avec succès.`);
    } else if (file.status === "error") {
      console.log("file error", file);
      // this.msg.error(`${file.name} file upload failed.`);
    }
  }

  loadParametreMaxSize() {
    // let parametrageCriteria: ParametrageCriteria = new ParametrageCriteria();
    // parametrageCriteria.code = "SIZE_UPLOAD_FILE";
    // this.parametrageService
    //   .findParametragesByCriteria(parametrageCriteria)
    //   .subscribe(
    //     (response: { valeur: string; }[]) => {
    //       this.uploadModel.maxSizeUpload = parseFloat(response[0].valeur);
    //       console.log("this.maxSizeUpload", this.uploadModel.maxSizeUpload);
    //     },
    //     (error: HttpErrorResponse) => {
    //       this.handleError(error);
    //     }
    //   );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  beforeUpload = (file: NzUploadFile, fileList: NzUploadFile[]) => {
    return new Observable((observer: Observer<boolean>) => {
      console.log("file.type", file);
      // let type = file.name.split(".").pop();
      // console.log("file.type", type);
      // const rptdesign = type == "rptdesign";
      const rptdesign = true;
      // if (!rptdesign) {
      //   this.showErrorMessage(
      //     "Vous ne pouvez télécharger que des fichiers .rptdesign!"
      //   );
      //   observer.complete();
      //   return;
      // }

      const isLt2M = file.size / 1000 < this.uploadModel.maxSizeUpload;
      if (!isLt2M) {
        this.showErrorMessage(
          "Le fichier doit être inférieure à " +
            this.uploadModel.maxSizeUpload +
            "Kb !"
        );
        observer.complete();
        return;
      }
      observer.next(rptdesign && isLt2M);
      observer.complete();
    });
  };

  removeUpload(index: number) {
    this.refDemoEntityForm.patchValue({ checkSum: null, fileName: null });
    this.uploadModel.fileAlreadyUploaded = false;
    if (this.uploadModel.fileList && this.uploadModel.fileList.length > 0) {
      this.uploadModel.fileList.splice(index, 1);
    }
  }
  // end upload
  // eslint-disable-next-line @angular-eslint/use-lifecycle-interface
  override ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}
