//---------------------------------------------------------------------------
#pragma hdrstop

#include "ProductsResourceU.h"
#include <memory>
//---------------------------------------------------------------------------
#pragma package(smart_init)
#pragma classgroup "System.Classes.TPersistent"
//---------------------------------------------------------------------------

__fastcall ProductsResourceU::ProductsResourceU(TComponent* Owner )
{
    try {
        TDatabase::InitCon();
	} catch (const Exception &E) {
	OutputDebugStringW(E.Message.c_str());
	}

}


void ProductsResourceU::GetAllProducts(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse){


	try{
		std::unique_ptr<TFDQuery> query(new TFDQuery(nullptr));
		query->Connection = TDatabase::GetCon();
		query->SQL->Text = "SELECT * FROM products";
		query->Open();
		TJSONArray* jsonArray = new TJSONArray();

		while (!query->Eof)
		{
			TJSONObject* obj = new TJSONObject();
			obj->AddPair("id", query->FieldByName("id")->AsInteger);
			obj->AddPair("name", query->FieldByName("name")->AsString);
			obj->AddPair("price", query->FieldByName("price")->AsFloat);
			obj->AddPair("quantity", query->FieldByName("quantity")->AsInteger);
			obj->AddPair("units", query->FieldByName("units")->AsString);

			jsonArray->AddElement(obj);
			query->Next();
		}
		if (!jsonArray) {
			AResponse->RaiseBadRequest("Nao ha nenhum produto");
            return;
		}
		AResponse->Body->SetValue(jsonArray,true);
	}catch(Exception& E){
	   AResponse->RaiseBadRequest("Error", E.Message);
	}

}

void ProductsResourceU::GetProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse){


    int productId = ARequest->Params->Values["id"].ToIntDef(0);
	if(productId == 0){
		AResponse->RaiseBadRequest("ID do produto nao informado");
		return;
	}

	try{
		std::unique_ptr<TFDQuery> query(new TFDQuery(nullptr));
		query->Connection = TDatabase::GetCon();
		query->SQL->Text = "SELECT * FROM products WHERE id = :id";
		query->ParamByName("id")->AsInteger = productId;
		query->Open();
		if (query->IsEmpty())
        {
            AResponse->RaiseNotFound("Produto nao encontrado.");
            return;
		}

		TJSONObject* JsonObj = new TJSONObject();
		JsonObj->AddPair("id", query->FieldByName("id")->AsInteger);
		JsonObj->AddPair("name", query->FieldByName("name")->AsString);
		JsonObj->AddPair("price", query->FieldByName("price")->AsFloat);
		JsonObj->AddPair("quantity", query->FieldByName("quantity")->AsInteger);
		JsonObj->AddPair("units", query->FieldByName("units")->AsString);

		AResponse->Body->SetValue(JsonObj, true);

	}catch(Exception& E){
                AResponse->RaiseBadRequest("Error",E.Message);
	}
}
void ProductsResourceU::PostProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse){

	if (!AContext->User) {
		AResponse->RaiseUnauthorized("Token inválido ou expirado");
		return;
	}

	if(!AContext->User->Groups->Contains("admin")){
		AResponse->RaiseUnauthorized("Voce nao tem permissão para acessar esse recurso");
		return;
	}

	try{
		TJSONObject* JsonObj;

		if (!ARequest->Body->TryGetObject(JsonObj)){
			AResponse->RaiseBadRequest("JSON inv�lido.");
			return;
		}

		std::unique_ptr<TFDQuery> query(new TFDQuery(nullptr));
		query->Connection = TDatabase::GetCon();
		query->SQL->Text = "INSERT INTO products (name, price, quantity, units) "
						   "VALUES (:name, :price, :quantity, :units)";
		query->ParamByName("name")->AsString = JsonObj->GetValue("name")->Value();;
		query->ParamByName("price")->AsFloat = JsonObj->GetValue("price")->AsType<double>();
		query->ParamByName("quantity")->AsInteger =JsonObj->GetValue("quantity")->AsType<int>();
		query->ParamByName("units")->AsString =  JsonObj->GetValue("units")->Value();
		query->ExecSQL();

		AResponse->Body->SetValue(new TJSONString("Produto adicionado com sucesso!"),true);
	}catch (Exception& E) {
		AResponse->RaiseBadRequest("Error", E.Message);
	}

}

void ProductsResourceU::PutProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse){
	if (!AContext->User) {
		AResponse->RaiseUnauthorized("Token inválido ou expirado");
		return;
	}

	if(!AContext->User->Groups->Contains("admin")){
		AResponse->RaiseUnauthorized("Voce nao tem permissão para acessar esse recurso");
		return;
	}
	int productId = ARequest->Params->Values["id"].ToIntDef(0);
	if(productId == 0){
		 AResponse->RaiseBadRequest("ID não informado");
		 return;
	}
	try{
		TJSONObject* JsonObj;

		if (!ARequest->Body->TryGetObject(JsonObj)){
			AResponse->RaiseBadRequest("JSON inv�lido.");
			return;
		}


		std::unique_ptr<TFDQuery> query(new TFDQuery(nullptr));
		query->Connection = TDatabase::GetCon();
		query->SQL->Text = "UPDATE products SET name = :name, price = :price, quantity = :quantity, units = :units WHERE id = :id";
		query->ParamByName("name")->AsString = JsonObj->GetValue("name")->Value();;
		query->ParamByName("price")->AsFloat = JsonObj->GetValue("price")->AsType<double>();
		query->ParamByName("quantity")->AsInteger =JsonObj->GetValue("quantity")->AsType<int>();
		query->ParamByName("units")->AsString =  JsonObj->GetValue("units")->Value();
		query->ParamByName("id")->AsInteger = productId;
		query->ExecSQL();

		AResponse->Body->SetValue(new TJSONString("Produto atualizado com sucesso"), true);
	}catch (Exception& E) {
		AResponse->RaiseBadRequest("Error", E.Message);
	}
}

void ProductsResourceU::DeleteProduct(TEndpointContext* AContext, TEndpointRequest* ARequest, TEndpointResponse* AResponse){

	if (!AContext->User) {
		AResponse->RaiseUnauthorized("Token inválido ou expirado");
		return;
	}

	if(!AContext->User->Groups->Contains("admin")){
		AResponse->RaiseUnauthorized("Voce nao tem permissão para acessar esse recurso");
		return;
	}

	int productId = ARequest->Params->Values["id"].ToIntDef(0);
	if(productId == 0){
		AResponse->RaiseBadRequest("ID não informado");
		return;
	}
	try{
		std::unique_ptr<TFDQuery> query(new TFDQuery(nullptr));
		query->Connection = TDatabase::GetCon();
		query->SQL->Text = "DELETE from products WHERE id = :id";
		query->ParamByName("id")->AsInteger = productId;
		query->ExecSQL();

		AResponse->Body->SetValue(new TJSONString("Produto removido com sucesso"), true);

	}   catch(Exception& E){
                AResponse->RaiseBadRequest("Error",E.Message);
	}
}

static void Register()
{
	std::unique_ptr<TEMSResourceAttributes> attributes(new TEMSResourceAttributes());
	attributes->ResourceName = "products";

    // Suffix para GET individual
    attributes->ResourceSuffix["GetProduct"] = "{id}";

    // Suffix para PUT/UPDATE
    attributes->ResourceSuffix["PutProduct"] = "{id}";

    // Suffix para DELETE
    attributes->ResourceSuffix["DeleteProduct"] = "{id}";

    // Endpoints para POST e PUT
    attributes->EndPointName["POST"] = "AddProduct";
	attributes->EndPointName["PUT"] = "UpdateProduct";
    attributes->EndPointName["DELETE"] = "DeleteProduct";

	RegisterResource(__typeinfo(ProductsResourceU), attributes.release());
}

#pragma startup Register 32
