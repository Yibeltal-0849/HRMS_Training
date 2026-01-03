import {Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../environments/environment';
import { PlannedTraining } from '../shared/planned-training.model';
import { FormGroup } from '@angular/forms';


@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  formdata:PlannedTraining
  AddPlanneTraining:FormGroup
  taskid;
  docID;
  sdpID;
  todo;
  servID
  servName
  ApCode
  AppNO
  AppCode
  taskID
  ApplicationNo:string=null
  disablefins:boolean=true
  licenseServID;
  validated:boolean=false;

  private PlotManagementUrl = environment.rootPath + 'Plot_Registration';  // URL to web api
  private PropertyListUrl = environment.rootPath + 'Property_Registration';  // URL to web api
  private CertificateVersionUrl = environment.rootPath + 'Certificate_Version';  // URL to web api
  private DeedUrl = environment.rootPath + 'Deed_Registration';  // URL to web api
  private License_ServiceURL = environment.rootPath + 'License_Service';  // URL to web api
  private saveFileLookUP = environment.rootPath + 'BPEL/SaveDocumentMaster';  // URL to web api
 // private getAllDocumentURL = environment.rootPath + 'BPEL/getAllDocument'; 
  //for review button
  private getAllDocumentURL = environment.rootPath + 'BPEL/getAllDocument';  
  private SaveNoteURL = environment.rootPath + 'BPEL/Edit_postit_notes';  // URL to web api
  private AddNoteURL = environment.rootPath + 'BPEL/Set_postit_notes';  // URL to web api
  private SendNoteURL = environment.rootPath + 'BPEL/sendNot';  // URL to web api
  private DeleteNoteURL = environment.rootPath + 'BPEL/Delete_postit_notes';  // URL to web api
  private GetNoteURL = environment.rootPath + 'BPEL/Get_postit_notes'; 
  private getToDoURL = environment.rootPath + 'BPEL/todo';  // URL to web api // URL to web api
  private isvalidatedURL = environment.rootPath + 'BPEL/isvalidated';  // URL to web api
  private RemoveDocURL = environment.rootPath + 'BPEL/Remove_RequrementDocument';  // URL to web api
  //for review button

  //private GetNoteURL = environment.rootPath + 'BPEL/Get_postit_notes'; 
  private CustomerTypeLookUP = environment.rootPath + 'Customer_Type_Lookup';  // URL to web api
  private CustomerLookUP = environment.rootPath + 'Customer';  // URL to web api
  private SuspendedReasonLookUP = environment.rootPath + 'Suspension_Reason_Lookup';  // URL to web api
  private PropertyTypeLookUP = environment.rootPath + 'Property_Type_Lookup';  // URL to web api
  private PropertyStatusLookUP = environment.rootPath + 'Property_StatusLookup';  // URL to web api
  private ServiceDeliveryUnitLookUP = environment.rootPath + 'BPEL/AllOrg';
  private Deed_Transfer_Lookup = environment.rootPath + 'Deed_Transfer_Lookup/Get';
  private Lease_Type_Lookup = environment.rootPath + 'Lease_Type_Lookup/Get';
  private WoredaLookUP = environment.rootPath + 'Woreda_Lookup';  // URL to web api
  private PlotStutusLookUP = environment.rootPath + 'Plotl_Status_Lookup';  // URL to web api
  private PlotLandUseLookUP = environment.rootPath + 'Plot_Type_Of_Use_Lookup';  // URL to web api
  private saveFormDataURL = environment.rootPath + 'BPEL/Savedata';  // URL to web api
  private getTaskRuleURL = environment.rootPath + 'BPEL/TaskRule';  // URL to web api
  private getTodandAppNoURL = environment.rootPath + 'BPEL/TodandAppNo';  // URL to web api
  private getRequerdURL = environment.rootPath + 'BPEL/getRequrementDocumentOfTasks';  // URL to web api
  private nextTaskCompleteURL = environment.rootPath + 'BPEL/nextTaskComplete';  // URL to web api
  private nextTaskAcceptOrRejectURl = environment.rootPath + 'BPEL/nextTaskAcceptOrReject';  // URL to web api
  private SaveDataURL = environment.rootPath + 'BPEL/SaveData';  // URL to web api
  private GetDataURL = environment.rootPath + 'BPEL/GetData';  // URL to web api
  private TrainingAppStatus =environment.rootPath + 'BPEL/GetLookUp?DropGownName=Training_Application_Status'
  private TrainingStatus = environment.rootPath + 'BPEL/GetLookUp?DropGownName=training_Application_Status'
  private Training= environment.rootPath2 + 'HRA/Training';  // URL to web api
  private TrainingApplication = environment.rootPath2 + 'HRA/TrainingApplication';  // URL to web api
  private PlannedTraining = environment.rootPath2 + 'HRA/PlanedTraining';  // URL to web api
  private TrainApplicationByID = environment.rootPath2 + 'HRA/TrainingApplication/TrainingPlanedID'
  private PlannedTrainingByApp =environment.rootPath2 + 'HRA/PlanedTraining/ApplicationCode'
  private PlannedTrainingByID = environment.rootPath2 + 'HRA/PlanedTraining/TrainingPlanedID'
  private PlannedTraininnApplication = environment.rootPath2 + 'HRA/TrainingApplication'
  
  private Employee = environment.rootPath2 + 'HRA/CEmployee' 
  private EmployeeByID = environment.rootPath2 + 'HRA/CEmployee/EmployeeId'
  private Trainee = environment.rootPath2 + 'HRA/Trainee'
  private ViewUserInfo = environment.rootPath2 + 'view/ViewAspNetUsersWorkInfoDetail'
  private Vendor = environment.rootPath2 + 'finance/CVendor'
  private ViewInnititativeURL=environment.rootPath2 + 'view/ViewInnititativeAvalableForRequest'
  private MytasksUrl = environment.rootPath + 'BPEL/GetlistofTodo';//mytask url
  private BackURL = environment.rootPath + 'BPEL/TaskBack';
 
  

  constructor(private http: HttpClient) {
  }

  disableBrowserBackButton(){
    window.history.pushState(null, null, window.location.href);
    window.onpopstate = function () {
        window.history.go(1);
    };
  }
  getMytasks(org) {
    return this.http.get(this.MytasksUrl + '?username=' + environment.username +
      '&orgid=' + org + '&lanid=10D04E8B-3361-E111-95D5-00E04C05559B&userroll' +
      '=00000000-0000-0000-0000-000000000000');
  }
  // Training

  getTraining() {
    return this.http.get<any>(this.Training);
  }
   getTrainingStatus() {
    return this.http.get<any>(this.TrainingStatus);
  }
 getTrainingApplicationALl() {
    return this.http.get<any>(this.PlannedTraininnApplication);
  }
  getTrainingByID(Training_ID) {
    return this.http.get<any>(this.Training + '/' + Training_ID);
  }

  saveTraining(data) {
    return this.http.post(this.Training, data);
  }

  updateTraining(data) {
    return this.http.put(this.Training, data);
  }

  deleteTraining(Training_ID) {
    return this.http.delete(this.Training + '/' + Training_ID);
  }

  //Training Application

  getTrainingApplication() {
    return this.http.get<any>(this.TrainingApplication);
  }

  getTrainingApplicationById(IPA_ID) {
    return this.http.get<any>(this.TrainApplicationByID + '/' + IPA_ID);
  }

  saveTrainingApplication(data) {
    return this.http.post(this.TrainingApplication, data);
  }

  updateTrainingApplication(data) {
    return this.http.put(this.TrainingApplication, data);
  }
  getTrainingPlanByAppCode(App_Code){
    return this.http.get<any>(this.PlannedTrainingByApp + '/' + App_Code)
  }
  deleteTrainingApplication(Train_Plan_ID, Emp_ID) {
    return this.http.delete(this.TrainingApplication + '/' + Train_Plan_ID + "/" + Emp_ID);
  }

  // Planned Training

  getTrainingPlan() {
    return this.http.get<any>(this.PlannedTraining);
  }

  getTrainingPlanByID(Planned_Training_ID) {
    return this.http.get<any>(this.PlannedTrainingByID + '/' + Planned_Training_ID);
  }

  saveTrainingPlan(data) {
    return this.http.post(this.PlannedTraining, data);
  }

  updateTrainingPlan(data) {
    return this.http.put(this.PlannedTraining, data);
  }

  deletegetTrainingPlan(Planned_Training_ID) {
    return this.http.delete(this.PlannedTraining + '/' + Planned_Training_ID);
  }
  
  //Employee

  getEmployee(){
    return this.http.get<any>(this.Employee)
  }
  getEmployeeByID(Emp_ID){
    return this.http.get<any>(this.EmployeeByID +  '/' + Emp_ID)
  }
  getVendor(){
    return this.http.get<any>(this.Vendor)
  }
  //Training Participant

   getTrainingParticipant() {
    return this.http.get<any>(this.Trainee);
  }

  getTrainingParticipantByID(Participant_ID) {
    return this.http.get<any>(this.Trainee + '/' + Participant_ID);
  }

  saveTrainingParticipant(data) {
    return this.http.post(this.Trainee, data);
  }

  updateTrainingParticipant(data) {
    return this.http.put(this.Trainee, data);
  }

  deleteTrainingParticipant(Participant_ID) {
    return this.http.delete(this.Trainee + '/' + Participant_ID, null);
  }

  getUserInfoByUserName(userName){
    return this.http.get<any>(this.ViewUserInfo + '/' + userName)
  }
  getApplicationStatus(){
    return this.http.get<any>(this.TrainingAppStatus)
  }
  getViewInnititativeAvalableForRequest(){
    return this.http.get<any>(this.ViewInnititativeURL)
  }
 
  saveFormData(formData) {
    const ApplicationCode = '00000000-0000-0000-0000-000000000000';
    const serviceId = '000000-0000-0000-0000-000000000000';
    const taskid = 'c8c52994-57e4-4b3a-a7be-1d00ea0db37f';
    const orgid = '930d1c20-9e0e-4a50-9eb2-e542fafbad68';
    const userid = environment.username;
    const json = formData;
    const docid = '00000000-0000-0000-0000-000000000000';
    return this.http.put<any>(this.saveFormDataURL, {
      ApplicationCode,
      serviceId,
      taskid,
      orgid,
      userid,
      json,
      docid
    });
  }
  Back(ApplicationNo, todoid) {
    return (this.http.post(this.BackURL + '?' + 'ApplicationNo=' + ApplicationNo + '&UserName=' +
      environment.username + '&todoid=' + todoid, null));
  }


  saveFile(DocData, FileType, ApplicationNo, RequrementID, TaskType, Requrement,docID) {
    // console.log('File', File);
    /*return this.http.post(this.saveFileLookUP + '?' + 'TaskType=' + TaskType + '&ApplicationNo=' + ApplicationNo + '&DocData=' + File + '&uid=00000000-0000-0000-0000-000000000000' + '&FileType=' + Type + '&RequrementID=' + ReqId + '&Requrement=' + Requrement, null);*/


    return this.http.post(this.saveFileLookUP, {
      TaskType,
      ApplicationNo,
      DocData,
      uid: environment.username,
      FileType,
      RequrementID,
      Requrement,
      docID
    });
  }

  getTodandAppNo(AppNo) {
    return (this.http.get<any[]>(this.getTodandAppNoURL + '?' + 'ApplicationNo=' + AppNo));
  }

  getAll(AppNo) {
    return (this.http.get<any[]>(this.License_ServiceURL + '?' + 'sortOrder=test&currentFilter=' +
      AppNo + '&searchString&pageIndex&pageSize'));
  }

  getPriveys(certefcatcode) {
    return (this.http.get<any[]>(this.License_ServiceURL + '?' + 'sortOrder=test&currentFilter=' +
      certefcatcode + '&searchString&pageIndex&pageSize'));
  }

  getRequerdDocs(TaskID) {
    return this.http.get(this.getRequerdURL + '?TaskID=' + TaskID);
  }

  getTaskRule(tasksId) {
    return this.http.post(
      this.getTaskRuleURL + "?" + "taskid=" + tasksId + "&langid=00000000-0000-0000-0000-000000000000",
      null
    );
  }
  getPlotManagement(plotid) {
    return this.http.get(this.PlotManagementUrl + '?' + 'sortOrder=test&currentFilter=' + plotid + '&searchString&pageIndex&pageSize');
  }

  getPropertyList(plotid) {
    return this.http.get(this.PropertyListUrl + '?' + 'sortOrder=test&currentFilter=' + plotid +
      '&searchStringByPID&searchStringByPloteID&pageIndex&pageSize');
  }

  getDeedTable(propertyID) {
    return this.http.get(this.DeedUrl + '?' + 'sortOrder=test&currentFilter=' + propertyID +
      '&searchString&pageIndex&pageSize');
  }

  getCertificateVersion(ownerShipid) {
    return this.http.get(this.CertificateVersionUrl + '?' + 'sortOrder=test&currentFilter=' +
      ownerShipid + '&searchString&pageIndex&pageSize');
  }

  getCustomerLookUP() {
    return this.http.get(this.CustomerLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getCustomerTypeLookUP() {
    return this.http.get(this.CustomerTypeLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getSuspendedReasonLookUP() {
    return this.http.get(this.SuspendedReasonLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getPropertyTypeLookUP() {
    return this.http.get(this.PropertyTypeLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getPropertyStatusLookUP() {
    return this.http.get(this.PropertyStatusLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }


  getServiceDeliveryUnitLookUP() {
    return this.http.get(this.ServiceDeliveryUnitLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getTransferTypeLookUP() {
    return this.http.get(this.Deed_Transfer_Lookup + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }
  getLease_Type_Lookup() {
    return this.http.get(this.Lease_Type_Lookup + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getWoredaLookUP() {
    return this.http.get(this.WoredaLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getPlotStutusLookUP() {
    return this.http.get(this.PlotStutusLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  getPlotLandUseLookUP() {
    return this.http.get(this.PlotLandUseLookUP + '?' + 'sortOrder=test&currentFilter&searchString&pageIndex&pageSize');
  }

  Submit(AppCode, docID, todoID, ruleid) {
    return this.http.post(this.nextTaskCompleteURL + '?ApplicationNo=' + AppCode + '&docid=' + docID
      + '&todoid=' + todoID + '&userName=' + environment.username + '&status=C&Taskruleid=' + ruleid + '&ispending=false', null);
  }

  SubmitAR(AppCode, docID, todoID, ruleid) {
    return this.http.post(this.nextTaskAcceptOrRejectURl + '?ApplicationNo=' + AppCode + '&docid=' + docID
      + '&eid=00000000-0000-0000-0000-000000000000&isPending=false&todoid=' + todoID +
      '&userName=' + environment.username + '&status=C&taskruleid=' + ruleid, null);
  }

  saveForm(ApplicationCode, serviceId, taskid, orgid, json, docid, todoID) {
    return this.http.post(this.SaveDataURL + '?ApplicationCode=' + ApplicationCode + '&serviceId=' +
      serviceId + '&taskid=' + taskid + '&orgid=' + orgid + '&UserName='+environment.username+ '&json=' +json + '&docid=' +
      docid + '&todoID=' + todoID, null);
  }

  GetForm(docid) {
    return this.http.get(this.GetDataURL + '?docid=' + docid);
  }

   //for review button
   RemoveDoc(DocCode) {
    return this.http.post(this.RemoveDocURL + '?currentUserId=' + environment.username
      + '&document_code=' +
      DocCode, null);
  }

   getAllDocument(ApplicationCode, DocID) {
    return (this.http.get<any[]>(this.getAllDocumentURL + '?' + 'ApplicationCode=' + ApplicationCode + '&DocID=' + DocID));
  }
  GetNote(ApplicationNo) {
    return this.http.post(this.GetNoteURL + '?Application_number=' + ApplicationNo, null);
  }
  addNote(ApplicationNumber, Msg,docid) {
    return this.http.post(this.AddNoteURL + '?Application_number=' + ApplicationNumber + '&uid=' + environment.username + '&Msg=' +
      Msg + '&docid=' + docid, null);
  }
  getToDo(todoid) {
    return this.http.get(this.getToDoURL + '?todoid=' + todoid);
  }
  
  isvalidated(todoid, taskid, Plotid, ProperyID, DocID) {
    return this.http.get(this.isvalidatedURL + '?Username=' + environment.username
      + '&todoid=' + todoid + '&taskid=' + taskid + '&Plotid=' + Plotid + '&ProperyID=' + ProperyID + '&DocID=' + DocID);
  }

  DeleteNote(ApplicationNo, noteid) {
    return this.http.post(this.DeleteNoteURL + '?Application_number=' + ApplicationNo + '&postitid=' + noteid, null);
  }

  sendNote(msg, AppNo, todoid, orgid) {
    return this.http.post(this.SendNoteURL + '?meg=' + msg + '&Application_number=' +
      AppNo + '&todoid=' + todoid + '&orgid=' + orgid, null);
  }
  saveNote(msg, noteid, docid) {
    return this.http.post(this.SaveNoteURL + '?msg=' + msg + '&postitid=' +
      noteid + '&docid=' + docid, null);
  }


  
}
